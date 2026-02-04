import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Menu,
  X,
  Target,
  Share2,
  BarChart3,
  FileText,
  TrendingUp,
  Search,
  Lightbulb,
  Rocket,
  LineChart,
  CheckCircle2,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  ArrowRight
} from 'lucide-react'

function BravoMarketing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-navy-900">BRAVO</span>
              <span className="text-2xl font-light text-blue-600 ml-1">MARKETING</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-gray-600 hover:text-navy-900 transition-colors">About</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-600 hover:text-navy-900 transition-colors">Services</button>
              <button onClick={() => scrollToSection('process')} className="text-gray-600 hover:text-navy-900 transition-colors">Process</button>
              <button onClick={() => scrollToSection('founder')} className="text-gray-600 hover:text-navy-900 transition-colors">Founder</button>
              <button onClick={() => scrollToSection('contact')} className="bg-navy-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition-colors">
                Get Started
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-gray-600 hover:text-navy-900 py-2">About</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left text-gray-600 hover:text-navy-900 py-2">Services</button>
              <button onClick={() => scrollToSection('process')} className="block w-full text-left text-gray-600 hover:text-navy-900 py-2">Process</button>
              <button onClick={() => scrollToSection('founder')} className="block w-full text-left text-gray-600 hover:text-navy-900 py-2">Founder</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full bg-navy-900 text-white px-6 py-3 rounded-full hover:bg-blue-800 transition-colors text-center">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-navy-900 via-navy-800 to-blue-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              We Don't Create Ads.<br />
              <span className="text-blue-400">We Create Brands People Trust.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10">
              Bravo Marketing is a strategy-driven digital marketing agency helping businesses grow through branding, content, and performance marketing — not guesswork.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('services')}
                className="bg-white text-navy-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                Build My Brand <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
              >
                Get a Free Strategy Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-8">
            Most businesses don't fail because of low budgets.
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            They fail because they're doing <span className="font-semibold text-navy-900">random marketing</span>.
          </p>

          <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
            <div className="space-y-4 text-left text-gray-600 text-lg">
              <p>One day it's a boosted post.</p>
              <p>Next day it's a reel copied from someone else.</p>
              <p>Then an ad… with no clear message, no brand, no system.</p>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-100">
              <p className="text-2xl font-bold text-navy-900">That's not marketing. That's noise.</p>
            </div>
          </div>

          <p className="text-xl text-blue-600 font-semibold">
            Bravo Marketing exists to fix this.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                About Bravo Marketing
              </h2>
              <div className="space-y-6 text-gray-600 text-lg">
                <p>
                  Bravo Marketing was built on a simple belief: <span className="font-semibold text-navy-900">real growth comes from strategy, not shortcuts</span>.
                </p>
                <p>
                  We help businesses move from random posting and wasted ad spend to clear positioning, strong branding, and marketing systems that actually convert.
                </p>
                <p>
                  We don't chase trends. <span className="font-semibold text-navy-900">We build foundations</span>.
                </p>
                <p>
                  Because brands that last are built with clarity, consistency, and trust.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-navy-900 to-blue-800 rounded-2xl p-8 text-white">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Strategy First</h3>
                    <p className="text-gray-300">Every campaign starts with research and planning</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Brand-First Approach</h3>
                    <p className="text-gray-300">Building recognition before running ads</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Long-term Growth</h3>
                    <p className="text-gray-300">Sustainable results, not short-term spikes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive marketing solutions for sustainable growth</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Brand Strategy */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Brand Strategy</h3>
              <p className="text-gray-600 mb-4">We define who you are, who you're for, and why you matter.</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Brand positioning</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Brand voice & messaging</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Visual direction</li>
              </ul>
            </div>

            {/* Social Media Marketing */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                <Share2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Social Media Marketing</h3>
              <p className="text-gray-600 mb-4">Not just posting — purposeful content.</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Content strategy & calendar</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Platform selection</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Growth & engagement planning</li>
              </ul>
            </div>

            {/* Paid Advertising */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Paid Advertising</h3>
              <p className="text-gray-600 mb-4">Ads with structure, not hope.</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Facebook & Instagram Ads</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Google Ads strategy</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Retargeting systems</li>
              </ul>
            </div>

            {/* Content Marketing */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Content Marketing</h3>
              <p className="text-gray-600 mb-4">Stories that attract, educate, and convert.</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Reels & short-form strategy</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Narrative & educational posts</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Creative direction</li>
              </ul>
            </div>

            {/* Analytics & Optimization */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Analytics & Optimization</h3>
              <p className="text-gray-600 mb-4">Data tells the truth — we listen.</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> KPI tracking</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Performance reports</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Continuous optimization</li>
              </ul>
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-br from-navy-900 to-blue-800 rounded-2xl p-8 text-white flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">Ready to grow?</h3>
              <p className="text-gray-300 mb-6">Let's discuss how we can transform your marketing strategy.</p>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-white text-navy-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Book a Free Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">How We Work</h2>
            <p className="text-xl text-gray-600">A systematic approach to marketing success</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-semibold text-blue-600 mb-2">Step 1</div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Discovery</h3>
              <p className="text-gray-600">We understand your business, goals, audience, and challenges.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-semibold text-blue-600 mb-2">Step 2</div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Strategy</h3>
              <p className="text-gray-600">We design a custom marketing plan — not copied templates.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-semibold text-blue-600 mb-2">Step 3</div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Execution</h3>
              <p className="text-gray-600">Content, ads, and creatives aligned with your brand identity.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <LineChart className="w-8 h-8 text-white" />
              </div>
              <div className="text-sm font-semibold text-blue-600 mb-2">Step 4</div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Optimization</h3>
              <p className="text-gray-600">We track performance, learn from data, and improve results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="founder" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Meet the Mind Behind Bravo Marketing</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-navy-900 to-blue-800 rounded-2xl aspect-square flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-6xl font-bold">HT</span>
                </div>
                <h3 className="text-2xl font-bold">Hamad Tariq</h3>
                <p className="text-gray-300">Founder & Brand Strategist</p>
              </div>
            </div>

            <div>
              <div className="space-y-6 text-gray-600 text-lg">
                <p>
                  Bravo Marketing wasn't built in a boardroom. It was built through learning, testing, failing, and understanding how real businesses struggle with marketing.
                </p>
                <p>
                  Hamad Tariq started Bravo Marketing after noticing one common problem: most businesses were running ads, but building no brand.
                </p>
                <p>
                  Random posts. Boosted ads without strategy. Money spent — clarity missing.
                </p>
                <p>
                  Instead of following shortcuts, Hamad focused on understanding branding, audience psychology, and systems that actually scale.
                </p>
              </div>

              <blockquote className="mt-8 pl-6 border-l-4 border-blue-600">
                <p className="text-xl font-semibold text-navy-900 italic">
                  "Marketing should create clarity first — sales follow naturally."
                </p>
                <cite className="text-gray-600 not-italic">— Hamad Tariq</cite>
              </blockquote>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-navy-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
                >
                  Work Directly With the Founder <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Bravo Section */}
      <section className="py-20 px-4 bg-navy-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Why Bravo Marketing</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Strategy before execution",
              "Brand-first approach",
              "Clean, consistent visuals",
              "No random marketing",
              "Long-term growth mindset",
              "Results-driven campaigns"
            ].map((item, index) => (
              <div key={index} className="bg-white/10 rounded-xl p-6 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-400 flex-shrink-0" />
                <span className="text-white font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-navy-900 via-navy-800 to-blue-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to build a brand — not just run ads?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            If you're serious about growth, clarity, and results, Bravo Marketing is ready to help you build something real.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-white text-navy-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              Book a Free Strategy Call <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Let's Build Your Brand
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">Let's discuss how we can grow your brand</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-navy-900 text-white py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-navy-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <a href="mailto:contact@bravomarketing.com" className="flex items-center gap-3 text-gray-600 hover:text-navy-900 transition-colors">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    contact@bravomarketing.com
                  </a>
                  <a href="tel:+92XXXXXXXXX" className="flex items-center gap-3 text-gray-600 hover:text-navy-900 transition-colors">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    +92 XXX XXX XXXX
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-navy-900 mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-navy-900 hover:text-white transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-navy-900 hover:text-white transition-all">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-navy-900 to-blue-800 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Book a Strategy Call</h3>
                <p className="text-gray-300 mb-4">Get a free 30-minute consultation to discuss your marketing goals.</p>
                <button className="bg-white text-navy-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  Schedule Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white">BRAVO</span>
              <span className="text-2xl font-light text-blue-400 ml-1">MARKETING</span>
            </div>
            <p className="text-gray-400 text-center md:text-right">
              &copy; {new Date().getFullYear()} Bravo Marketing. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: BravoMarketing,
})
