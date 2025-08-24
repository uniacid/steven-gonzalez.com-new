/**
 * Tests for Experience Data Management
 */

import {
  getExperiences,
  getFeaturedExperiences,
  getExperienceById,
  getExperiencesByCompany,
  getAllTechnologies,
  getExperiencesByTechnology,
  getCareerDuration,
  getTechnologyExperience,
  getExperiencesByDateRange,
  getRecentExperiences,
  experienceToTimelineItem,
  getExperiencesAsTimelineItems,
  getExperienceStats,
  type Experience,
  type TimelineItemProps,
  type ExperienceStats
} from '@/lib/experience'

describe('Experience Data Management', () => {
  describe('getExperiences', () => {
    it('should return all experiences sorted by end date (most recent first)', () => {
      const experiences = getExperiences()
      
      expect(experiences).toHaveLength(7)
      expect(experiences[0].company).toBe('Sync Development, Inc.') // Present end date
      expect(experiences[1].company).toBe('Promenade Group')
      expect(experiences[6].company).toBe('Various Companies')
    })
    
    it('should handle "Present" end dates correctly in sorting', () => {
      const experiences = getExperiences()
      const syncDev = experiences.find(exp => exp.company === 'Sync Development, Inc.')
      const promenade = experiences.find(exp => exp.company === 'Promenade Group')
      
      expect(syncDev?.endDate).toBe('Present')
      expect(promenade?.endDate).toBe('2025-08')
      
      // Sync Dev should be sorted before Promenade since Present > 2025-08
      const syncIndex = experiences.findIndex(exp => exp.company === 'Sync Development, Inc.')
      const promIndex = experiences.findIndex(exp => exp.company === 'Promenade Group')
      expect(syncIndex).toBeLessThan(promIndex)
    })
  })

  describe('getFeaturedExperiences', () => {
    it('should return only featured experiences', () => {
      const featured = getFeaturedExperiences()
      
      expect(featured.length).toBeGreaterThan(0)
      expect(featured.every(exp => exp.featured)).toBe(true)
      expect(featured).toContainEqual(expect.objectContaining({
        company: 'Promenade Group'
      }))
      expect(featured).toContainEqual(expect.objectContaining({
        company: 'LexisNexis Risk'
      }))
    })
    
    it('should not include non-featured experiences', () => {
      const featured = getFeaturedExperiences()
      const earlyCareer = featured.find(exp => exp.company === 'Various Companies')
      
      expect(earlyCareer).toBeUndefined()
    })
  })

  describe('getExperienceById', () => {
    it('should return experience by valid ID', () => {
      const experience = getExperienceById('promenade-group')
      
      expect(experience).toBeDefined()
      expect(experience?.company).toBe('Promenade Group')
      expect(experience?.role).toBe('Senior Software Engineer')
    })
    
    it('should return undefined for invalid ID', () => {
      const experience = getExperienceById('non-existent-id')
      
      expect(experience).toBeUndefined()
    })
  })

  describe('getExperiencesByCompany', () => {
    it('should return experiences matching company name (case insensitive)', () => {
      const experiences = getExperiencesByCompany('promenade')
      
      expect(experiences).toHaveLength(1)
      expect(experiences[0].company).toBe('Promenade Group')
    })
    
    it('should return experiences with partial company name matches', () => {
      const experiences = getExperiencesByCompany('Watsco')
      
      expect(experiences).toHaveLength(1)
      expect(experiences[0].company).toBe('Gemaire (Watsco – NYSE: WSO)')
    })
    
    it('should return empty array for non-existent company', () => {
      const experiences = getExperiencesByCompany('NonExistentCompany')
      
      expect(experiences).toHaveLength(0)
    })
  })

  describe('getAllTechnologies', () => {
    it('should return unique sorted list of all technologies', () => {
      const technologies = getAllTechnologies()
      
      expect(technologies).toContain('React')
      expect(technologies).toContain('PHP5')
      expect(technologies).toContain('Docker')
      expect(technologies).toContain('MySQL')
      
      // Should be sorted alphabetically
      const sorted = [...technologies].sort()
      expect(technologies).toEqual(sorted)
      
      // Should be unique (no duplicates)
      const unique = [...new Set(technologies)]
      expect(technologies).toEqual(unique)
    })
  })

  describe('getExperiencesByTechnology', () => {
    it('should return experiences using specific technology', () => {
      const reactExperiences = getExperiencesByTechnology('React')
      
      expect(reactExperiences.length).toBeGreaterThan(0)
      expect(reactExperiences.every(exp => 
        exp.technologies.some(tech => tech.includes('React'))
      )).toBe(true)
    })
    
    it('should handle case insensitive technology search', () => {
      const phpExperiences = getExperiencesByTechnology('php')
      
      expect(phpExperiences.length).toBeGreaterThan(0)
      expect(phpExperiences.some(exp =>
        exp.technologies.some(tech => tech.toLowerCase().includes('php'))
      )).toBe(true)
    })
    
    it('should return empty array for non-existent technology', () => {
      const experiences = getExperiencesByTechnology('NonExistentTech')
      
      expect(experiences).toHaveLength(0)
    })
  })

  describe('getCareerDuration', () => {
    it('should calculate career duration from 2007 to current year', () => {
      const duration = getCareerDuration()
      const currentYear = new Date().getFullYear()
      const expectedDuration = currentYear - 2007
      
      expect(duration).toBe(expectedDuration)
      expect(duration).toBeGreaterThan(15) // Should be at least 16+ years
    })
  })

  describe('getTechnologyExperience', () => {
    it('should calculate total years of experience with PHP', () => {
      const phpYears = getTechnologyExperience('PHP')
      
      expect(phpYears).toBeGreaterThan(0)
      // Should include experience from multiple positions
      expect(phpYears).toBeGreaterThan(5)
    })
    
    it('should handle case insensitive technology lookup', () => {
      const jsYears = getTechnologyExperience('javascript')
      
      expect(jsYears).toBeGreaterThan(0)
    })
    
    it('should return 0 for non-existent technology', () => {
      const years = getTechnologyExperience('NonExistentTech')
      
      expect(years).toBe(0)
    })
    
    it('should handle "Present" end dates in calculations', () => {
      const nodeYears = getTechnologyExperience('Node.js')
      
      expect(nodeYears).toBeGreaterThan(0)
      // Should properly calculate years including "Present" positions
    })
  })

  describe('Experience data validation', () => {
    it('should have all required fields for each experience', () => {
      const experiences = getExperiences()
      
      experiences.forEach(exp => {
        expect(exp.id).toBeDefined()
        expect(exp.role).toBeDefined()
        expect(exp.company).toBeDefined()
        expect(exp.dateRange).toBeDefined()
        expect(exp.location).toBeDefined()
        expect(exp.description).toBeDefined()
        expect(exp.technologies).toBeDefined()
        expect(exp.summary).toBeDefined()
        expect(exp.startDate).toBeDefined()
        expect(exp.endDate).toBeDefined()
        expect(typeof exp.featured).toBe('boolean')
        
        // Validate arrays
        expect(Array.isArray(exp.description)).toBe(true)
        expect(Array.isArray(exp.technologies)).toBe(true)
        expect(exp.description.length).toBeGreaterThan(0)
        expect(exp.technologies.length).toBeGreaterThan(0)
        
        // Validate date formats
        expect(exp.startDate).toMatch(/^\d{4}-\d{2}$/)
        expect(exp.endDate === 'Present' || /^\d{4}-\d{2}$/.test(exp.endDate)).toBe(true)
      })
    })
    
    it('should have unique IDs for all experiences', () => {
      const experiences = getExperiences()
      const ids = experiences.map(exp => exp.id)
      const uniqueIds = [...new Set(ids)]
      
      expect(ids).toEqual(uniqueIds)
    })
    
    it('should have at least one featured experience', () => {
      const featured = getFeaturedExperiences()
      
      expect(featured.length).toBeGreaterThan(0)
    })
    
    it('should have proper chronological ordering in data', () => {
      const experiences = getExperiences()
      
      // Should start with most recent positions
      expect(experiences[0].endDate === 'Present' || experiences[0].endDate >= '2021-01').toBe(true)
      
      // Should end with earliest positions
      const lastExp = experiences[experiences.length - 1]
      expect(lastExp.startDate).toMatch(/^200[7-9]-/)
    })
  })

  describe('Helper Functions', () => {
    describe('getExperiencesByDateRange', () => {
      it('should return experiences within specified date range', () => {
        const experiences = getExperiencesByDateRange(2018, 2021)
        
        expect(experiences.length).toBeGreaterThan(0)
        // Should include LexisNexis (2018-2021) and Promenade (2021-2025)
        expect(experiences.some(exp => exp.company === 'LexisNexis Risk')).toBe(true)
        expect(experiences.some(exp => exp.company === 'Promenade Group')).toBe(true)
      })
      
      it('should handle single year range', () => {
        const experiences = getExperiencesByDateRange(2019)
        
        expect(experiences.length).toBeGreaterThan(0)
        // Should only include experiences active in 2019
        expect(experiences.some(exp => exp.company === 'LexisNexis Risk')).toBe(true)
        expect(experiences.some(exp => exp.company === 'Sync Development, Inc.')).toBe(true)
        
        // Should not include Promenade Group (started 2021)
        expect(experiences.some(exp => exp.company === 'Promenade Group')).toBe(false)
        
        experiences.forEach(exp => {
          const startYear = parseInt(exp.startDate.split('-')[0])
          const endYear = exp.endDate === 'Present' 
            ? new Date().getFullYear()
            : parseInt(exp.endDate.split('-')[0])
          expect(startYear <= 2019 && endYear >= 2019).toBe(true)
        })
      })
    })

    describe('getRecentExperiences', () => {
      it('should return most recent 3 experiences by default', () => {
        const recent = getRecentExperiences()
        
        expect(recent).toHaveLength(3)
        expect(recent[0].company).toBe('Sync Development, Inc.')
        expect(recent[1].company).toBe('Promenade Group')
      })
      
      it('should return specified number of experiences', () => {
        const recent = getRecentExperiences(2)
        
        expect(recent).toHaveLength(2)
      })
    })

    describe('experienceToTimelineItem', () => {
      it('should convert Experience to TimelineItemProps format', () => {
        const experience = getExperienceById('promenade-group')!
        const timeline = experienceToTimelineItem(experience)
        
        expect(timeline.role).toBe(experience.role)
        expect(timeline.company).toBe(experience.company)
        expect(timeline.dateRange).toBe(experience.dateRange)
        expect(timeline.location).toBe(experience.location)
        expect(timeline.description).toEqual(experience.description)
        expect(timeline.technologies).toEqual(experience.technologies)
        expect(timeline.achievements).toEqual(experience.achievements)
      })
    })

    describe('getExperiencesAsTimelineItems', () => {
      it('should convert all experiences to timeline format', () => {
        const timelineItems = getExperiencesAsTimelineItems()
        const experiences = getExperiences()
        
        expect(timelineItems).toHaveLength(experiences.length)
        
        timelineItems.forEach((item, index) => {
          expect(item.role).toBe(experiences[index].role)
          expect(item.company).toBe(experiences[index].company)
        })
      })
    })

    describe('getExperienceStats', () => {
      it('should return comprehensive experience statistics', () => {
        const stats = getExperienceStats()
        
        expect(stats.totalExperiences).toBe(7)
        expect(stats.totalYears).toBeGreaterThan(15)
        expect(stats.featuredCount).toBeGreaterThan(0)
        expect(Array.isArray(stats.topTechnologies)).toBe(true)
        expect(stats.topTechnologies.length).toBeGreaterThan(0)
        expect(Array.isArray(stats.companiesWorkedFor)).toBe(true)
        expect(stats.companiesWorkedFor).toHaveLength(7)
        expect(stats.currentRole).toBeDefined()
        expect(stats.currentRole?.endDate).toBe('Present')
      })
      
      it('should properly rank top technologies', () => {
        const stats = getExperienceStats()
        
        // Technologies used in multiple positions should rank higher
        expect(stats.topTechnologies).toContain('MySQL')
        expect(stats.topTechnologies).toContain('jQuery')
        expect(stats.topTechnologies.length).toBeLessThanOrEqual(10)
      })
    })
  })
})