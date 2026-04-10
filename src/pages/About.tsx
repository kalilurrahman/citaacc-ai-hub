import SEO from '../components/SEO'
import { GraduationCap, Target, Globe, Users, Mail, BookOpen, Linkedin, Brain } from 'lucide-react'

const BOARD = [
  { name: 'Dr. Shanthi Priya', role: 'Editor-in-Chief', dept: 'CSE, 1990', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=faces' },
  { name: 'Suresh Krishnamurthy', role: 'Technical Editor', dept: 'ECE, 2006', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces' },
  { name: 'Anitha Selvam', role: 'Associate Editor', dept: 'EEE, 2002', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=faces' },
  { name: 'Rajesh Venkataraman', role: 'Digital Lead', dept: 'CSE, 2012', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces' },
]

export default function About() {
  return (
    <>
      <SEO title="About" description="About CITAACC AI Insights — the AI knowledge hub of the CIT Chennai Chapter Alumni Association, serving CIT Coimbatore alumni since 2025." />

      {/* Hero */}
      <div className="pt-24 pb-16 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6">
            <Brain className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-gold-300 text-xs font-semibold uppercase tracking-wider">About Us</span>
          </div>
          <h1 className="font-bold text-4xl lg:text-5xl mb-4">
            Where Alumni Expertise <br />
            <span className="text-gold-400">Meets AI Intelligence</span>
          </h1>
          <p className="text-steel-300 text-lg max-w-2xl mx-auto leading-relaxed">
            CITAACC AI Insights is the official knowledge hub of the CIT Chennai Chapter Alumni Association, dedicated to exploring the intersection of artificial intelligence and every engineering discipline practiced by CIT Coimbatore graduates.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

        {/* Mission */}
        <section aria-label="Mission" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Target, title: 'Our Mission', text: 'To democratise AI knowledge for engineers — making cutting-edge research accessible, practical, and relevant to the real-world challenges CIT alumni face every day.' },
            { icon: Globe, title: 'Our Reach', text: 'From Coimbatore to California, our authors and readers span 40+ countries and every major engineering industry. 3,200+ subscribers and growing.' },
            { icon: Users, title: 'Our Community', text: 'Founded in 2025 by the CIT Chennai Chapter as the digital voice of over 80,000 CIT alumni — one of Tamil Nadu\'s most accomplished engineering networks.' },
          ].map(c => (
            <div key={c.title} className="card p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-gold-500/12 flex items-center justify-center mx-auto mb-4">
                <c.icon className="w-6 h-6 text-gold-500" />
              </div>
              <h2 className="font-bold text-navy-900 dark:text-white mb-2">{c.title}</h2>
              <p className="text-steel-500 dark:text-steel-400 text-sm leading-relaxed">{c.text}</p>
            </div>
          ))}
        </section>

        {/* CIT History */}
        <section aria-label="CIT Coimbatore history">
          <div className="card p-8 bg-gradient-to-br from-steel-50 to-white dark:from-navy-900 dark:to-navy-800">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-6 h-6 text-gold-500" />
              <h2 className="font-bold text-navy-900 dark:text-white text-2xl">CIT Coimbatore — Since 1956</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-steel-600 dark:text-steel-300 leading-relaxed">
              <div className="space-y-4">
                <p>
                  The Coimbatore Institute of Technology was established in <strong className="text-navy-900 dark:text-white">1956</strong> — one of the first self-financing engineering colleges in Tamil Nadu. Located in the <strong className="text-navy-900 dark:text-white">Avinashi Road, Coimbatore</strong>, it has been affiliated with Anna University and accredited by NAAC with an 'A' grade.
                </p>
                <p>
                  Over nearly seven decades, CIT has produced more than <strong className="text-navy-900 dark:text-white">80,000 engineers</strong> who hold senior positions at organisations including ISRO, DRDO, Zoho, TCS, Infosys, L&T, NHAI, Samsung, Google, and hundreds of MSMEs across Tamil Nadu.
                </p>
              </div>
              <div className="space-y-4">
                <p>
                  The <strong className="text-navy-900 dark:text-white">CIT Alumni Association – Chennai Chapter (CITAACC)</strong> was established in 2001 to strengthen the professional network of CIT graduates in the Chennai metropolitan area and beyond.
                </p>
                <p>
                  The Chapter organises annual alumni meets, industry talks, hackathons, scholarship programmes, and the CITAACC AI Insights publication — keeping the CIT community at the forefront of technological innovation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Board */}
        <section aria-label="Editorial board">
          <h2 className="font-bold text-navy-900 dark:text-white text-2xl mb-6">Editorial Board</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BOARD.map(m => (
              <div key={m.name} className="card p-4 flex gap-4 items-center">
                <img src={m.avatar} alt={m.name} className="w-14 h-14 rounded-xl object-cover border-2 border-gold-400/25 flex-shrink-0" />
                <div>
                  <div className="font-bold text-navy-900 dark:text-white text-sm">{m.name}</div>
                  <div className="text-gold-500 text-xs font-semibold">{m.role}</div>
                  <div className="text-steel-400 text-xs mt-0.5">{m.dept}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Submit Guidelines */}
        <section aria-label="Article submission guidelines">
          <div className="card p-8 border-l-4 border-gold-500">
            <div className="flex items-center gap-3 mb-5">
              <BookOpen className="w-5 h-5 text-gold-500" />
              <h2 className="font-bold text-navy-900 dark:text-white text-xl">Article Submission Guidelines</h2>
            </div>
            <ul className="space-y-3 text-sm text-steel-600 dark:text-steel-300">
              {[
                'Authors must be CIT Coimbatore alumni (any batch or department).',
                'Articles should be 800–2,000 words on an AI topic relevant to your engineering discipline.',
                'Include your name, department, batch year, current role, and a brief bio.',
                'All submissions undergo peer review by our editorial board (3–5 business days).',
                'We welcome original research, practical case studies, technology explainers, and career insights.',
                'Provide 2–4 relevant tags and suggest a hero image from Unsplash.',
                'Submit via the "Submit Article" button or email editor@citaacc.com.',
              ].map((g, i) => (
                <li key={i} className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-500 text-xs font-bold flex-shrink-0 mt-0.5">{i+1}</span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section aria-label="Contact information">
          <div className="card p-6 text-center">
            <h2 className="font-bold text-navy-900 dark:text-white text-xl mb-3">Get in Touch</h2>
            <p className="text-steel-500 dark:text-steel-400 text-sm mb-5">For editorial inquiries, collaborations, or sponsorship opportunities:</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:editor@citaacc.com" className="flex items-center gap-2 btn btn-primary px-5 py-2.5 rounded-xl">
                <Mail className="w-4 h-4" /> editor@citaacc.com
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 btn btn-secondary px-5 py-2.5 rounded-xl">
                <Linkedin className="w-4 h-4" /> Connect on LinkedIn
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
