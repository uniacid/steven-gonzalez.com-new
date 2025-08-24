#!/usr/bin/env node

/**
 * Lighthouse audit script for case study pages
 * Runs performance audits and generates optimization recommendations
 */

const lighthouse = require('lighthouse')
const chromeLauncher = require('chrome-launcher')
const fs = require('fs').promises
const path = require('path')

// Configuration
const AUDIT_CONFIG = {
  extends: 'lighthouse:default',
  settings: {
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'],
    emulatedFormFactor: 'desktop',
    throttling: {
      rttMs: 40,
      throughputKbps: 10240,
      cpuSlowdownMultiplier: 1,
    }
  }
}

const MOBILE_CONFIG = {
  ...AUDIT_CONFIG,
  settings: {
    ...AUDIT_CONFIG.settings,
    emulatedFormFactor: 'mobile',
    throttling: {
      rttMs: 150,
      throughputKbps: 1638.4,
      cpuSlowdownMultiplier: 4,
    }
  }
}

// URLs to audit
const AUDIT_URLS = [
  'http://localhost:3000/',
  'http://localhost:3000/case-studies',
  'http://localhost:3000/case-studies/promenade-pos-stripe',
  'http://localhost:3000/case-studies/beyond79-platform',
  'http://localhost:3000/case-studies/lexisnexis-fraud-risk',
  'http://localhost:3000/case-studies/gemaire-b2b'
]

// Performance thresholds
const PERFORMANCE_THRESHOLDS = {
  performance: 90,
  accessibility: 95,
  'best-practices': 90,
  seo: 95,
  // Web Vitals thresholds
  'first-contentful-paint': 1800,
  'largest-contentful-paint': 2500,
  'cumulative-layout-shift': 0.1,
  'total-blocking-time': 200,
  'speed-index': 3400
}

class LighthouseAuditor {
  constructor() {
    this.results = []
    this.recommendations = []
  }

  async runAudit(url, config, device = 'desktop') {
    console.log(`🔍 Auditing ${url} (${device})...`)
    
    let chrome
    try {
      chrome = await chromeLauncher.launch({ chromeFlags: config.settings.chromeFlags })
      config.settings.port = chrome.port

      const result = await lighthouse(url, config)
      
      if (!result) {
        throw new Error('Lighthouse returned no results')
      }

      const report = this.processResults(result.lhr, url, device)
      this.results.push(report)

      return report
    } catch (error) {
      console.error(`❌ Audit failed for ${url}:`, error.message)
      return null
    } finally {
      if (chrome) {
        await chrome.kill()
      }
    }
  }

  processResults(lhr, url, device) {
    const categories = lhr.categories
    const audits = lhr.audits

    const scores = {
      performance: Math.round(categories.performance.score * 100),
      accessibility: Math.round(categories.accessibility.score * 100),
      'best-practices': Math.round(categories['best-practices'].score * 100),
      seo: Math.round(categories.seo.score * 100)
    }

    const webVitals = {
      'first-contentful-paint': audits['first-contentful-paint']?.numericValue || 0,
      'largest-contentful-paint': audits['largest-contentful-paint']?.numericValue || 0,
      'cumulative-layout-shift': audits['cumulative-layout-shift']?.numericValue || 0,
      'total-blocking-time': audits['total-blocking-time']?.numericValue || 0,
      'speed-index': audits['speed-index']?.numericValue || 0
    }

    const opportunities = categories.performance.auditRefs
      .filter(ref => audits[ref.id] && audits[ref.id].details && audits[ref.id].details.overallSavingsMs > 100)
      .map(ref => ({
        id: ref.id,
        title: audits[ref.id].title,
        description: audits[ref.id].description,
        savingsMs: audits[ref.id].details.overallSavingsMs,
        savingsBytes: audits[ref.id].details.overallSavingsBytes
      }))
      .sort((a, b) => b.savingsMs - a.savingsMs)

    const violations = this.findThresholdViolations(scores, webVitals)

    return {
      url,
      device,
      timestamp: new Date().toISOString(),
      scores,
      webVitals,
      opportunities,
      violations,
      resourceSummary: this.getResourceSummary(audits),
      diagnostics: this.getDiagnostics(audits)
    }
  }

  findThresholdViolations(scores, webVitals) {
    const violations = []

    // Check category scores
    Object.entries(scores).forEach(([category, score]) => {
      if (score < PERFORMANCE_THRESHOLDS[category]) {
        violations.push({
          type: 'category',
          metric: category,
          actual: score,
          threshold: PERFORMANCE_THRESHOLDS[category],
          severity: score < PERFORMANCE_THRESHOLDS[category] * 0.8 ? 'high' : 'medium'
        })
      }
    })

    // Check Web Vitals
    Object.entries(webVitals).forEach(([metric, value]) => {
      if (PERFORMANCE_THRESHOLDS[metric] && value > PERFORMANCE_THRESHOLDS[metric]) {
        violations.push({
          type: 'webvital',
          metric,
          actual: value,
          threshold: PERFORMANCE_THRESHOLDS[metric],
          severity: value > PERFORMANCE_THRESHOLDS[metric] * 1.5 ? 'high' : 'medium'
        })
      }
    })

    return violations
  }

  getResourceSummary(audits) {
    const resourceSummary = audits['resource-summary']
    if (!resourceSummary || !resourceSummary.details) {
      return {}
    }

    const items = resourceSummary.details.items || []
    const summary = {}

    items.forEach(item => {
      summary[item.resourceType] = {
        count: item.requestCount,
        size: Math.round(item.transferSize / 1024) // KB
      }
    })

    return summary
  }

  getDiagnostics(audits) {
    const diagnostics = {}

    // Main thread work breakdown
    if (audits['mainthread-work-breakdown']) {
      const workBreakdown = audits['mainthread-work-breakdown'].details?.items || []
      diagnostics.mainThreadWork = workBreakdown
        .map(item => ({
          category: item.group,
          duration: Math.round(item.duration)
        }))
        .sort((a, b) => b.duration - a.duration)
        .slice(0, 5)
    }

    // Network requests
    if (audits['network-requests']) {
      const networkRequests = audits['network-requests'].details?.items || []
      diagnostics.slowestRequests = networkRequests
        .filter(req => req.networkEndTime > 0)
        .map(req => ({
          url: req.url,
          duration: Math.round(req.networkEndTime - req.networkRequestTime),
          transferSize: Math.round(req.transferSize / 1024)
        }))
        .sort((a, b) => b.duration - a.duration)
        .slice(0, 10)
    }

    return diagnostics
  }

  generateRecommendations() {
    const recommendations = []

    this.results.forEach(result => {
      // Performance recommendations
      if (result.scores.performance < 90) {
        recommendations.push({
          category: 'Performance',
          url: result.url,
          device: result.device,
          priority: result.scores.performance < 70 ? 'high' : 'medium',
          recommendations: this.getPerformanceRecommendations(result)
        })
      }

      // Accessibility recommendations
      if (result.scores.accessibility < 95) {
        recommendations.push({
          category: 'Accessibility',
          url: result.url,
          device: result.device,
          priority: result.scores.accessibility < 80 ? 'high' : 'medium',
          recommendations: this.getAccessibilityRecommendations(result)
        })
      }
    })

    return recommendations
  }

  getPerformanceRecommendations(result) {
    const recommendations = []

    // Based on opportunities
    result.opportunities.slice(0, 3).forEach(opportunity => {
      switch (opportunity.id) {
        case 'unused-css-rules':
          recommendations.push('Remove unused CSS to reduce bundle size')
          break
        case 'unused-javascript':
          recommendations.push('Remove unused JavaScript to improve loading speed')
          break
        case 'render-blocking-resources':
          recommendations.push('Eliminate render-blocking resources by inlining critical CSS and deferring non-critical scripts')
          break
        case 'unoptimized-images':
          recommendations.push('Optimize images by using modern formats (WebP, AVIF) and appropriate sizing')
          break
        case 'server-response-time':
          recommendations.push('Improve server response time through caching and optimization')
          break
        default:
          recommendations.push(opportunity.description)
      }
    })

    // Based on Web Vitals
    if (result.webVitals['largest-contentful-paint'] > 2500) {
      recommendations.push('Optimize Largest Contentful Paint by preloading critical images and improving server response time')
    }

    if (result.webVitals['cumulative-layout-shift'] > 0.1) {
      recommendations.push('Reduce Cumulative Layout Shift by setting explicit dimensions for images and avoiding layout-shifting content')
    }

    return recommendations
  }

  getAccessibilityRecommendations(result) {
    // Basic accessibility recommendations
    return [
      'Ensure all images have descriptive alt text',
      'Verify color contrast ratios meet WCAG AA standards',
      'Add proper ARIA labels to interactive elements',
      'Ensure keyboard navigation works for all interactive components'
    ]
  }

  async generateReport() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const reportDir = path.join(process.cwd(), 'lighthouse-reports')
    
    try {
      await fs.mkdir(reportDir, { recursive: true })
    } catch (error) {
      // Directory might already exist
    }

    // Generate summary report
    const summary = this.generateSummary()
    const summaryPath = path.join(reportDir, `lighthouse-summary-${timestamp}.json`)
    await fs.writeFile(summaryPath, JSON.stringify(summary, null, 2))

    // Generate HTML report
    const htmlReport = this.generateHTMLReport(summary)
    const htmlPath = path.join(reportDir, `lighthouse-report-${timestamp}.html`)
    await fs.writeFile(htmlPath, htmlReport)

    // Generate CI-friendly report
    const ciReport = this.generateCIReport(summary)
    const ciPath = path.join(reportDir, `lighthouse-ci-${timestamp}.json`)
    await fs.writeFile(ciPath, JSON.stringify(ciReport, null, 2))

    console.log(`📊 Reports generated:`)
    console.log(`  Summary: ${summaryPath}`)
    console.log(`  HTML: ${htmlPath}`)
    console.log(`  CI: ${ciPath}`)

    return { summaryPath, htmlPath, ciPath }
  }

  generateSummary() {
    const recommendations = this.generateRecommendations()
    
    return {
      timestamp: new Date().toISOString(),
      results: this.results,
      recommendations,
      averageScores: this.calculateAverageScores(),
      worstPerformers: this.getWorstPerformers(),
      passFailSummary: this.getPassFailSummary()
    }
  }

  calculateAverageScores() {
    if (this.results.length === 0) return {}

    const totals = { performance: 0, accessibility: 0, 'best-practices': 0, seo: 0 }
    
    this.results.forEach(result => {
      Object.keys(totals).forEach(key => {
        totals[key] += result.scores[key] || 0
      })
    })

    Object.keys(totals).forEach(key => {
      totals[key] = Math.round(totals[key] / this.results.length)
    })

    return totals
  }

  getWorstPerformers() {
    return this.results
      .sort((a, b) => a.scores.performance - b.scores.performance)
      .slice(0, 3)
      .map(result => ({
        url: result.url,
        device: result.device,
        performanceScore: result.scores.performance,
        issues: result.violations.length
      }))
  }

  getPassFailSummary() {
    const summary = { passed: 0, failed: 0, total: this.results.length }
    
    this.results.forEach(result => {
      const meetsThresholds = Object.entries(result.scores).every(([category, score]) => {
        return score >= PERFORMANCE_THRESHOLDS[category]
      })
      
      if (meetsThresholds) {
        summary.passed++
      } else {
        summary.failed++
      }
    })

    return summary
  }

  generateHTMLReport(summary) {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>Lighthouse Audit Report</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; }
    .header { background: #f5f5f5; padding: 20px; border-radius: 5px; }
    .score { display: inline-block; margin: 10px; padding: 10px; border-radius: 5px; color: white; }
    .score.good { background: #0cce6b; }
    .score.needs-improvement { background: #ffa400; }
    .score.poor { background: #ff4e42; }
    .results { margin: 20px 0; }
    .result { margin: 10px 0; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
    .recommendations { background: #fff3cd; padding: 15px; border-radius: 5px; margin: 10px 0; }
  </style>
</head>
<body>
  <div class="header">
    <h1>Lighthouse Audit Report</h1>
    <p>Generated: ${new Date().toLocaleDateString()}</p>
    <p>Total Pages Audited: ${summary.results.length}</p>
  </div>

  <div class="results">
    <h2>Average Scores</h2>
    ${Object.entries(summary.averageScores).map(([category, score]) => `
      <div class="score ${this.getScoreClass(score, category)}">
        ${category}: ${score}
      </div>
    `).join('')}
  </div>

  <div class="results">
    <h2>Detailed Results</h2>
    ${summary.results.map(result => `
      <div class="result">
        <h3>${result.url} (${result.device})</h3>
        <p>Performance: ${result.scores.performance} | 
           Accessibility: ${result.scores.accessibility} | 
           Best Practices: ${result.scores['best-practices']} | 
           SEO: ${result.scores.seo}</p>
        
        ${result.violations.length > 0 ? `
          <div class="recommendations">
            <h4>Issues Found:</h4>
            <ul>
              ${result.violations.map(v => `<li>${v.metric}: ${v.actual} (threshold: ${v.threshold})</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </div>
    `).join('')}
  </div>

  <div class="results">
    <h2>Recommendations</h2>
    ${summary.recommendations.map(rec => `
      <div class="recommendations">
        <h4>${rec.category} - ${rec.url} (${rec.device})</h4>
        <ul>
          ${rec.recommendations.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
    `).join('')}
  </div>
</body>
</html>
    `
  }

  getScoreClass(score, category) {
    const threshold = PERFORMANCE_THRESHOLDS[category]
    if (score >= threshold) return 'good'
    if (score >= threshold * 0.8) return 'needs-improvement'
    return 'poor'
  }

  generateCIReport(summary) {
    return {
      success: summary.passFailSummary.failed === 0,
      averageScores: summary.averageScores,
      violations: summary.results.reduce((acc, result) => acc + result.violations.length, 0),
      recommendations: summary.recommendations.length,
      summary: `${summary.passFailSummary.passed}/${summary.passFailSummary.total} pages passed performance thresholds`
    }
  }
}

// CLI execution
async function main() {
  const auditor = new LighthouseAuditor()

  console.log('🚀 Starting Lighthouse audits...')
  console.log(`Auditing ${AUDIT_URLS.length} URLs on desktop and mobile`)

  // Run audits for all URLs
  for (const url of AUDIT_URLS) {
    // Desktop audit
    await auditor.runAudit(url, AUDIT_CONFIG, 'desktop')
    
    // Mobile audit
    await auditor.runAudit(url, MOBILE_CONFIG, 'mobile')
    
    // Small delay to prevent overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 1000))
  }

  // Generate reports
  const reports = await auditor.generateReport()
  
  console.log('✅ Lighthouse audits completed!')
  
  // Exit with error code if any audits failed
  const summary = auditor.generateSummary()
  if (summary.passFailSummary.failed > 0) {
    console.error(`❌ ${summary.passFailSummary.failed} pages failed performance thresholds`)
    process.exit(1)
  }
  
  console.log(`✅ All ${summary.passFailSummary.passed} pages passed performance thresholds`)
}

// Export for programmatic use
module.exports = { LighthouseAuditor, PERFORMANCE_THRESHOLDS }

// Run if called directly
if (require.main === module) {
  main().catch(error => {
    console.error('❌ Lighthouse audit failed:', error)
    process.exit(1)
  })
}