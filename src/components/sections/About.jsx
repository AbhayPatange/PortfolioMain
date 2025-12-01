import React from 'react'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'

const About = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Get to know me">
          About Me
        </SectionTitle>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main About Card */}
          <div className="md:col-span-2">
            <GlassCard hover={false}>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Hi! I'm{' '}
                  <span className="text-gradient font-semibold">
                    Abhay Patange
                  </span>
                  ,  a MERN full-stack developer who enjoys building
                  clean and user-friendly web applications. I like working end-to-end:
                  structuring the database, designing the API, and making sure the UI feels
                  smooth and intuitive for real users.
                </p>
                <p>
                  I’m always learning by building — currently working on full-stack projects like
                  an Airbnb-style booking platform and an AI-assisted resume analyzer.
                  I’m improving my backend architecture, authentication flows, and
                  data-driven features with MongoDB and Next.js.
                </p>
                <p>
                  Right now, I’m looking for an internship where I can:
                  • Work on real product features
                  • Learn from experienced engineers
                  • Deliver solutions that users actually care about
                </p>
                <p>
                  I take responsibility for what I build — not just the tasks I’m assigned.
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Quick Facts Card */}
          <div>
            <GlassCard hover={false}>
              <h3 className="text-xl font-semibold mb-6 text-gradient">
                Quick Facts
              </h3>
              <div className="space-y-4">

                <div>
                  <p className="text-gray-400 text-sm">Primary Skills</p>
                  <p className="text-white font-medium">
                    MERN Stack (React, Node.js, Express, MongoDB)
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Current Focus</p>
                  <p className="text-white font-medium">
                    Full-Stack Development with Next.js
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Education</p>
                  <p className="text-white font-medium">
                    Computer Science Engineering (3rd Year)
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Interests</p>
                  <p className="text-white font-medium">Product Design • Backend Engineering</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
