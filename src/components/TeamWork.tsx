import { useState } from 'react';
import { projectsData } from '../data/mockData';
import { Folder, Users, GitBranch, ShieldCheck, Terminal, Heart, Code, Award } from 'lucide-react';

export default function TeamWork() {
  const [activeProjectTab, setActiveProjectTab] = useState<'overview' | 'role' | 'impact'>('overview');
  
  // Filter out the Technika team project from the master data registry
  const teamProjects = projectsData.filter((p) => p.title.toLowerCase().includes('technika'));

  return (
    <div style={{ textAlign: 'left', margin: '40px 0', display: 'flex', flexDirection: 'column', gap: '40px' }}>
      
      {/* Dynamic Header Section */}
      <div>
        <h2 className="section-title">TEAM_WORK & LEADERSHIP</h2>
        <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '800px', lineHeight: '1.6' }}>
          Effective engineering isn't just about writing code—it's about enabling teams, coordinating architectural boundaries, 
          and delivering scalable systems together. Here is a breakdown of my engineering leadership, system integration, and collaborative contributions.
        </p>
      </div>

      {/* Leadership & Coordination Scorecard */}
      <div 
        className="brutalist-card" 
        style={{ 
          background: 'var(--accent-purple-light)', 
          padding: '24px', 
          borderLeftWidth: '8px',
          borderLeftColor: 'var(--accent-purple)'
        }}
      >
        <h3 style={{ fontSize: '20px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Users size={20} />
          <span>LEADERSHIP_IMPACT_SCORECARD</span>
        </h3>
        <div className="brutalist-grid-3" style={{ gap: '16px' }}>
          <div className="brutalist-card" style={{ padding: '16px', background: 'var(--bg-secondary)', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--accent-orange)', fontFamily: 'var(--font-heading)' }}>5-MEMBER</div>
            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginTop: '4px', color: 'var(--text-main)' }}>TEAM_LED</div>
          </div>
          <div className="brutalist-card" style={{ padding: '16px', background: 'var(--bg-secondary)', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--accent-purple)', fontFamily: 'var(--font-heading)' }}>12,000+</div>
            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginTop: '4px', color: 'var(--text-main)' }}>USERS_SERVED</div>
          </div>
          <div className="brutalist-card" style={{ padding: '16px', background: 'var(--bg-secondary)', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--accent-green-dark)', fontFamily: 'var(--font-heading)' }}>0_DOWN</div>
            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginTop: '4px', color: 'var(--text-main)' }}>DOWNTIME_DURING_LAUNCH</div>
          </div>
        </div>
      </div>

      {/* Featured Collaborative Project */}
      <div>
        <h3 style={{ fontSize: '24px', marginBottom: '20px', textTransform: 'uppercase', fontFamily: 'var(--font-heading)', borderBottom: '3px solid var(--border-color)', paddingBottom: '8px' }}>
          ★ FEATURED_TEAM_PROJECT
        </h3>

        {teamProjects.map((project) => (
          <div 
            key={project.id} 
            className="brutalist-card" 
            style={{ padding: '0px', overflow: 'hidden', marginBottom: '32px' }}
          >
            {/* Header band */}
            <div className="brutalist-header-band orange">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={16} />
                <span>TEAM_SYSTEMS_ENGINEERING</span>
              </div>
              <Folder size={16} />
            </div>

            {/* Content Body */}
            <div style={{ padding: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <h4 style={{ fontSize: '26px', lineHeight: '1.2' }}>{project.title}</h4>
                  <div style={{ fontSize: '14px', color: 'var(--accent-purple)', fontWeight: 700, marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                    ROLE: LEAD WEB DEVELOPER & INFRASTRUCTURE COORDINATOR
                  </div>
                </div>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutalist-btn"
                  style={{ padding: '8px 16px', fontSize: '12px' }}
                >
                  <svg style={{ width: '14px', height: '14px', fill: 'currentColor' }} viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  <span>TEAM_REPOSITORY</span>
                </a>
              </div>

              <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '24px', lineHeight: '1.6' }}>
                As the Lead Developer for BIT Mesra's official tech-management festival portal, I was responsible for coordinating 
                system architecture, assigning tasks to team members, managing API contracts, and ensuring backend robustness. 
                Our team successfully engineered a unified platform for events registration, automated QR ticketing, and secure payments.
              </p>

              {/* Inside Project Navigation */}
              <div style={{ display: 'flex', gap: '8px', borderBottom: '2px solid var(--border-color)', paddingBottom: '12px', marginBottom: '20px' }}>
                {[
                  { id: 'overview', label: 'THE_CHALLENGE' },
                  { id: 'role', label: 'KANAN_CONTRIBUTIONS' },
                  { id: 'impact', label: 'ARCH_AND_IMPACT' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveProjectTab(tab.id as any)}
                    className={`brutalist-btn ${activeProjectTab === tab.id ? 'primary' : ''}`}
                    style={{ padding: '6px 12px', fontSize: '11px', boxShadow: activeProjectTab === tab.id ? '1px 1px 0px #000' : '2px 2px 0px #000' }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Sub-tab views */}
              {activeProjectTab === 'overview' && (
                <div style={{ padding: '8px 0' }}>
                  <h5 style={{ fontSize: '15px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldCheck size={16} />
                    <span>THE SCALABILITY CHALLENGE</span>
                  </h5>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    With a student body of 10,000+ and dynamic event registrations launching simultaneously, previous years faced 
                    severe server bottlenecks, database lockups, and unverified transaction slips. As a team, we needed to build 
                    a resilient, distributed platform where registration, billing, and entry logging could occur seamlessly without failure.
                  </p>
                </div>
              )}

              {activeProjectTab === 'role' && (
                <div style={{ padding: '8px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h5 style={{ fontSize: '15px', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Code size={16} />
                    <span>MY TECHNICAL RESPONSIBILITIES</span>
                  </h5>
                  <ul style={{ paddingLeft: '20px', listStyleType: 'square', fontSize: '14px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li>
                      <strong>API Gateway & Contracts</strong>: Authored strict TypeScript interfaces for our REST endpoints to ensure robust integration between frontend developers and backend processes.
                    </li>
                    <li>
                      <strong>Secure Payments Pipeline</strong>: Implemented Razorpay payment hooks with cryptographic signature verification, preventing fraudulent registrations.
                    </li>
                    <li>
                      <strong>Infrastructure & NGINX Routing</strong>: Configured an NGINX reverse-proxy with load balancing rules to forward traffic seamlessly to clustered Node.js backend processes managed via PM2.
                    </li>
                    <li>
                      <strong>Code Reviews & Mentorship</strong>: Conducted weekly peer code reviews, ensuring standard formatting, memory leak prevention, and optimal query structuring.
                    </li>
                  </ul>
                </div>
              )}

              {activeProjectTab === 'impact' && (
                <div style={{ padding: '8px 0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <h5 style={{ fontSize: '15px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <GitBranch size={16} />
                      <span>HIGH-AVAILABILITY SYSTEM FLOW</span>
                    </h5>
                    {project.architectureDiagram && (
                      <pre style={{ margin: '8px 0', background: '#141416', color: '#4ade80' }}>
                        <code>{project.architectureDiagram}</code>
                      </pre>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
                    <span className="brutalist-tag green" style={{ padding: '4px 10px', fontSize: '12px' }}>
                      ✓ 100% SUCCESSFUL TRANSACTIONS
                    </span>
                    <span className="brutalist-tag purple" style={{ padding: '4px 10px', fontSize: '12px' }}>
                      ✓ 12,000+ USER REGISTRATIONS
                    </span>
                    <span className="brutalist-tag orange" style={{ padding: '4px 10px', fontSize: '12px' }}>
                      ✓ ZERO DATA MUTATION ISSUES
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Git-Style Contribution Activity Grid */}
      <div className="brutalist-card" style={{ background: 'var(--bg-secondary)' }}>
        <h3 style={{ fontSize: '20px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Terminal size={18} />
          <span>COLLABORATIVE_REPOSITORY_CONTRIBUTIONS</span>
        </h3>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          A simulated representation of code contributions, pull request merges, and systems integration commits in our team git repository.
        </p>

        {/* Git Contribution Heatmap Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '8px' }}>
            {Array.from({ length: 28 }).map((_, index) => {
              // Generate standard git commit density mock colors
              let color = 'rgba(0,0,0,0.05)';
              if (index % 7 === 0 || index === 11 || index === 17) {
                color = 'var(--accent-purple)'; // Heavy contributions
              } else if (index % 3 === 0 || index === 23) {
                color = 'var(--accent-purple-light)'; // Moderate contributions
              } else if (index % 2 === 0 || index === 5) {
                color = 'var(--accent-orange)'; // High impact pushes
              } else if (index % 5 === 0) {
                color = 'var(--accent-green)'; // Active reviews
              }
              
              return (
                <div 
                  key={index} 
                  style={{ 
                    width: '28px', 
                    height: '28px', 
                    backgroundColor: color, 
                    border: '2px solid var(--border-color)', 
                    boxShadow: '1px 1px 0px #000',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '9px',
                    fontWeight: 'bold',
                    color: index % 3 === 0 ? '#fff' : '#000'
                  }}
                  title={`Day ${index + 1}: Active Collaboration Pushes`}
                >
                  +{index + 2}
                </div>
              );
            })}
          </div>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', borderTop: '2px solid var(--border-color)', paddingTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--accent-orange)', border: '1px solid #000' }} />
              <span>Core Pushes</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--accent-purple)', border: '1px solid #000' }} />
              <span>System Merges</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'var(--accent-green)', border: '1px solid #000' }} />
              <span>PR Reviews</span>
            </div>
          </div>
        </div>
      </div>

      {/* Peer Testimonials & Collaboration Endorsements */}
      <div>
        <h3 style={{ fontSize: '24px', marginBottom: '20px', textTransform: 'uppercase', fontFamily: 'var(--font-heading)', borderBottom: '3px solid var(--border-color)', paddingBottom: '8px' }}>
          👥 COLLABORATOR_FEEDBACK
        </h3>
        
        <div className="brutalist-grid-2">
          
          <div className="brutalist-card hoverable" style={{ padding: '24px', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <strong style={{ fontSize: '16px', display: 'block' }}>Rishabh Sharma</strong>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>BACKEND_CO-DEVELOPER // TECHNIKA</span>
              </div>
              <Award size={20} style={{ color: 'var(--accent-orange)' }} />
            </div>
            <p style={{ fontSize: '14px', fontStyle: 'italic', lineHeight: '1.6', color: 'var(--text-muted)' }}>
              "Kanan's systematic coordination of API contracts saved us weeks of redundant integrations. When peak load caused MongoDB memory locks, Kanan led the redesign of our index structures and deployed PM2 cluster instances which brought response times down by 80% instantly."
            </p>
          </div>

          <div className="brutalist-card hoverable" style={{ padding: '24px', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <strong style={{ fontSize: '16px', display: 'block' }}>Anjali Mehta</strong>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>FRONTEND_DEV // TECHNIKA</span>
              </div>
              <Heart size={20} style={{ color: 'var(--accent-purple)' }} />
            </div>
            <p style={{ fontSize: '14px', fontStyle: 'italic', lineHeight: '1.6', color: 'var(--text-muted)' }}>
              "Kanan was an outstanding lead. He documented the payment flows and API routes meticulously. As a frontend dev, having clear mock payloads and clean, well-typed REST gates enabled me to build pages concurrently without blocking. A fantastic technical coordinator!"
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
