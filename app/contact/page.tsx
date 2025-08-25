'use client'

import React, { useState } from 'react'
import type { Metadata } from 'next'
import { CTAButton, DownloadButton } from '@/components/CTAButton'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Determine the API endpoint based on environment
      const apiEndpoint = process.env.NODE_ENV === 'development' 
        ? 'http://localhost:3000/api/send-email.php'
        : '/api/send-email.php'

      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        // Handle error response
        const errorMessage = result.message || 'Failed to send message. Please try again.'
        setErrors({ 
          message: errorMessage 
        })
        console.error('Form submission error:', result)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setErrors({ 
        message: 'Network error. Please check your connection and try again.' 
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_20%,rgba(59,130,246,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_40%_20%,rgba(59,130,246,0.04),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_80%,rgba(6,182,212,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_60%_80%,rgba(6,182,212,0.04),transparent_50%)]" />

      <main className="relative py-16 px-8">
        <div className="max-w-8xl mx-auto">
        {/* Page Header */}
        <section className="text-center mb-20 animate-fade-in-up">
          <h1 className="font-display font-black tracking-tight text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-8 text-gradient-primary">
            Let&apos;s Connect
          </h1>
          <div className="h-1.5 w-32 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 mx-auto rounded-full shadow-glow animate-pulse-gentle mb-8" />
          <p className="text-xl md:text-2xl lg:text-3xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-5xl mx-auto mb-12 font-light">
            I&apos;m always excited to discuss new opportunities, interesting projects, and ways we can work together.
            Whether you&apos;re looking for full-stack development, React expertise, or backend API development,
            I&apos;d love to hear from you.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-base text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-gradient-to-r from-success-500 to-success-600 rounded-full animate-pulse-gentle shadow-glow" />
              <span className="font-medium">Available for new projects</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 bg-neutral-400 rounded-full" />
            <span className="font-medium">Response within 24 hours</span>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Methods */}
          <section className="lg:col-span-1 animate-fade-in-up" style={{ animationDelay: '0.2s' }} data-testid="contact-info">
            <h2 className="font-display font-bold text-3xl lg:text-4xl mb-10 text-gradient-primary">
              Get In Touch
            </h2>

            <div className="space-y-8" data-testid="contact-grid">
              {/* Email */}
              <div className="card-modern p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle group" data-testid="contact-method">
                <div className="flex items-start gap-6">
                  <div className="bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-4 shadow-soft group-hover:shadow-glow transition-all duration-300" data-testid="contact-icon">
                    <svg className="w-7 h-7 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-xl mb-3 text-neutral-900 dark:text-neutral-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">Email</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                      Best for detailed project discussions and formal inquiries.
                    </p>
                    <a
                      href="mailto:steven@steven-gonzalez.com"
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors text-lg"
                    >
                      steven@steven-gonzalez.com
                    </a>
                  </div>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="card-modern p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle group" data-testid="contact-method">
                <div className="flex items-start gap-6">
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-4 shadow-soft group-hover:shadow-glow transition-all duration-300" data-testid="contact-icon">
                    <svg className="w-7 h-7 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-xl mb-3 text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">LinkedIn</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                      Connect professionally and view my complete career history.
                    </p>
                    <a
                      href="https://www.linkedin.com/in/steven-gonzalez-3999b78/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors text-lg"
                    >
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
              </div>

              {/* GitHub */}
              <div className="card-modern p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle group" data-testid="contact-method">
                <div className="flex items-start gap-6">
                  <div className="bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-700 dark:to-neutral-600 rounded-2xl p-4 shadow-soft group-hover:shadow-glow transition-all duration-300" data-testid="contact-icon">
                    <svg className="w-7 h-7 text-neutral-800 dark:text-neutral-200" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-xl mb-3 text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 transition-colors">GitHub</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                      Explore my code samples and open source contributions.
                    </p>
                    <a
                      href="https://github.com/uniacid"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-800 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-neutral-100 font-semibold transition-colors text-lg"
                    >
                      GitHub Profile
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="card-modern p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 card-hover-subtle group" data-testid="phone-contact">
                <div className="flex items-start gap-6">
                  <div className="bg-gradient-to-br from-success-100 to-success-200 dark:from-success-900/20 dark:to-success-800/20 rounded-2xl p-4 shadow-soft group-hover:shadow-glow transition-all duration-300" data-testid="contact-icon">
                    <svg className="w-7 h-7 text-success-600 dark:text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-xl mb-3 text-neutral-900 dark:text-neutral-100 group-hover:text-success-600 dark:group-hover:text-success-400 transition-colors">Phone</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                      Available for calls Monday-Friday, 9 AM - 6 PM PST.
                    </p>
                    <p className="text-success-600 dark:text-success-400 font-semibold text-lg">
                      Available upon request via email
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Download */}
            <div className="mt-12 p-8 bg-gradient-to-r from-primary-50/80 to-accent-50/80 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl border border-primary-200/50 dark:border-primary-800/30 shadow-soft">
              <h3 className="font-display font-semibold text-xl mb-4 text-gradient-primary">
                Download Resume
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
                I bring senior-level technical expertise in modern web development, with a proven track record
                of delivering high-quality applications using React, PHP, Node.js, and Python.
              </p>
              <DownloadButton
                href="/steven-gonzalez-resume.pdf"
                filename="Resume PDF"
                variant="primary"
                size="md"
                className="btn-primary-modern mb-3"
              />
              <p className="text-sm text-neutral-500 dark:text-neutral-500">PDF • Updated January 2025</p>
            </div>
          </section>

          {/* Contact Form */}
          <section className="lg:col-span-2 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="font-display font-bold text-3xl lg:text-4xl mb-10 text-gradient-primary">
              Send a Message
            </h2>

            {isSubmitted ? (
              <div className="bg-gradient-to-r from-success-50/80 to-success-100/50 dark:from-success-900/20 dark:to-success-800/20 border border-success-200/50 dark:border-success-800/30 rounded-2xl p-12 text-center shadow-soft">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-success-100 to-success-200 dark:from-success-900/40 dark:to-success-800/40 rounded-full mb-6 shadow-soft">
                  <svg className="w-10 h-10 text-success-600 dark:text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-2xl mb-4 text-success-800 dark:text-success-200">
                  Message Sent Successfully!
                </h3>
                <p className="text-lg text-success-700 dark:text-success-300 mb-6 leading-relaxed">
                  Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-success-600 dark:text-success-400 hover:text-success-700 dark:hover:text-success-300 font-semibold transition-colors text-lg"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" data-testid="contact-form">
                {/* General Form Error */}
                {errors.message && !errors.name && !errors.email && !errors.subject && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6">
                    <div className="flex items-start gap-4">
                      <svg className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">Unable to Send Message</h3>
                        <p className="text-red-700 dark:text-red-300">{errors.message}</p>
                        <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                          You can also email me directly at{' '}
                          <a href="mailto:steven@steven-gonzalez.com" className="underline font-semibold">
                            steven@steven-gonzalez.com
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-base font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 border rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm text-neutral-900 dark:text-neutral-100 text-lg ${
                        errors.name ? 'border-red-500 shadow-glow' : 'border-neutral-300 dark:border-neutral-600 hover:border-primary-300 dark:hover:border-primary-600'
                      }`}
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="mt-2 text-base text-red-600 dark:text-red-400 font-medium">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-base font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-6 py-4 border rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm text-neutral-900 dark:text-neutral-100 text-lg ${
                        errors.email ? 'border-red-500 shadow-glow' : 'border-neutral-300 dark:border-neutral-600 hover:border-primary-300 dark:hover:border-primary-600'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && <p className="mt-2 text-base text-red-600 dark:text-red-400 font-medium">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-base font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full px-6 py-4 border rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm text-neutral-900 dark:text-neutral-100 text-lg ${
                      errors.subject ? 'border-red-500 shadow-glow' : 'border-neutral-300 dark:border-neutral-600 hover:border-primary-300 dark:hover:border-primary-600'
                    }`}
                  >
                    <option value="">Select a subject...</option>
                    <option value="freelance">Freelance Project</option>
                    <option value="full-time">Full-time Opportunity</option>
                    <option value="consulting">Consulting Services</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="general">General Inquiry</option>
                  </select>
                  {errors.subject && <p className="mt-2 text-base text-red-600 dark:text-red-400 font-medium">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-base font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-6 py-4 border rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm text-neutral-900 dark:text-neutral-100 resize-none text-lg leading-relaxed ${
                      errors.message ? 'border-red-500 shadow-glow' : 'border-neutral-300 dark:border-neutral-600 hover:border-primary-300 dark:hover:border-primary-600'
                    }`}
                    placeholder="Tell me about your project, timeline, requirements, and how I can help..."
                  />
                  {errors.message && <p className="mt-2 text-base text-red-600 dark:text-red-400 font-medium">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${
                      isSubmitting
                        ? 'bg-neutral-400 text-white cursor-not-allowed'
                        : 'bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 text-white hover:shadow-glow transform hover:scale-105'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Send Message
                      </>
                    )}
                  </button>
                </div>

                {/* Privacy Notice */}
                <div className="text-sm text-neutral-500 dark:text-neutral-500 border-t border-neutral-200/50 dark:border-neutral-700/50 pt-8">
                  <p>
                    By sending this message, you agree that your contact information and message content may be stored
                    and used to respond to your inquiry. Your data will be handled with care and never shared with third parties.
                  </p>
                </div>
              </form>
            )}
          </section>
        </div>

        {/* Additional Information */}
        <section className="mt-24 text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="card-modern p-12 max-w-5xl mx-auto shadow-soft">
            <h2 className="font-display font-bold text-3xl lg:text-4xl mb-8 text-gradient-primary">
              What to Expect
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl mb-6 shadow-soft group-hover:shadow-glow transition-all duration-300">
                  <svg className="w-8 h-8 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-xl mb-4 text-neutral-900 dark:text-neutral-100">Quick Response</h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  I typically respond to all business day inquiries within 24 hours.
                </p>
              </div>

              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/20 dark:to-accent-800/20 rounded-2xl mb-6 shadow-soft group-hover:shadow-glow transition-all duration-300">
                  <svg className="w-8 h-8 text-accent-600 dark:text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-xl mb-4 text-neutral-900 dark:text-neutral-100">Detailed Discussion</h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  I&apos;ll ask thoughtful questions to understand your project and needs.
                </p>
              </div>

              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-success-100 to-success-200 dark:from-success-900/20 dark:to-success-800/20 rounded-2xl mb-6 shadow-soft group-hover:shadow-glow transition-all duration-300">
                  <svg className="w-8 h-8 text-success-600 dark:text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-xl mb-4 text-neutral-900 dark:text-neutral-100">Clear Next Steps</h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  I&apos;ll provide clear timelines, scope, and next steps for moving forward.
                </p>
              </div>
            </div>
          </div>
        </section>
        </div>
      </main>
    </div>
  )
}