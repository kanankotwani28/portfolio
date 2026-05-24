import { useState } from 'react';
import { projectsData } from '../data/mockData';
import { Folder, ChevronDown, ChevronUp, Cpu, Server, Database } from 'lucide-react';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'data-engineering' | 'ai-ml' | 'systems'>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'architecture'>('overview');

  const filteredProjects = projectsData.filter((project) => {
    if (activeCategory === 'all') return true;
    return project.category === activeCategory;
  });

  const toggleExpand = (id: string) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
    setActiveSubTab('overview');
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'data-engineering':
        return <Database size={16} />;
      case 'ai-ml':
        return <Cpu size={16} />;
      default:
        return <Server size={16} />;
    }
  };

  return (
    <div style={{ textAlign: 'left', margin: '40px 0' }}>
      <h2 className="section-title">PROJECTS_REGISTRY</h2>


      {/* Filter Options */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
        <button 
          className={`brutalist-btn ${activeCategory === 'all' ? 'primary' : ''}`}
          style={{ padding: '8px 16px', fontSize: '13px' }}
          onClick={() => setActiveCategory('all')}
        >
          [ALL]
        </button>
        <button 
          className={`brutalist-btn ${activeCategory === 'data-engineering' ? 'primary' : ''}`}
          style={{ padding: '8px 16px', fontSize: '13px' }}
          onClick={() => setActiveCategory('data-engineering')}
        >
          [DATA PIPELINES]
        </button>
        <button 
          className={`brutalist-btn ${activeCategory === 'ai-ml' ? 'primary' : ''}`}
          style={{ padding: '8px 16px', fontSize: '13px' }}
          onClick={() => setActiveCategory('ai-ml')}
        >
          [AI & ML SYSTEMS]
        </button>
        <button 
          className={`brutalist-btn ${activeCategory === 'systems' ? 'primary' : ''}`}
          style={{ padding: '8px 16px', fontSize: '13px' }}
          onClick={() => setActiveCategory('systems')}
        >
          [SYSTEMS INFRA]
        </button>
      </div>

      {/* Projects Grid */}
      <div className="brutalist-grid-2">
        {filteredProjects.map((project) => {
          const isExpanded = expandedProjectId === project.id;
          
          return (
            <div 
              key={project.id} 
              className="brutalist-card hoverable"
              style={{ 
                padding: '0px', 
                overflow: 'hidden',
                gridColumn: isExpanded ? '1 / -1' : 'auto'
              }}
            >
              {/* Header card band */}
              <div className={`brutalist-header-band ${
                project.category === 'data-engineering' ? 'orange' : 
                project.category === 'ai-ml' ? 'purple' : 'green'
              }`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {getCategoryIcon(project.category)}
                  <span>{project.category.replace('-', '_')}</span>
                </div>
                <Folder size={16} />
              </div>

              {/* Main content body */}
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '22px', marginBottom: '12px' }}>{project.title}</h3>
                
                <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="brutalist-tag" style={{ fontSize: '11px', padding: '2px 8px' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="brutalist-btn"
                    style={{ padding: '8px 16px', fontSize: '12px' }}
                  >
                    <svg style={{ width: '14px', height: '14px', fill: 'currentColor' }} viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    <span>SOURCE_CODE</span>
                  </a>

                  <button 
                    onClick={() => toggleExpand(project.id)}
                    className="brutalist-btn yellow"
                    style={{ padding: '8px 16px', fontSize: '12px' }}
                  >
                    {isExpanded ? (
                      <>
                        <span>COLLAPSE DIVE</span>
                        <ChevronUp size={14} />
                      </>
                    ) : (
                      <>
                        <span>DEEP_ARCH_DIVE</span>
                        <ChevronDown size={14} />
                      </>
                    )}
                  </button>
                </div>

                {/* Expandable Panels */}
                {isExpanded && (
                  <div style={{ marginTop: '24px', borderTop: '3px solid var(--border-color)', paddingTop: '24px', textAlign: 'left' }}>
                    {/* Sub-navigation Tabs */}
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                      <button
                        onClick={() => setActiveSubTab('overview')}
                        className={`brutalist-btn ${activeSubTab === 'overview' ? 'primary' : ''}`}
                        style={{ padding: '8px 16px', fontSize: '12px' }}
                      >
                        Overview
                      </button>
                      <button
                        onClick={() => setActiveSubTab('architecture')}
                        className={`brutalist-btn ${activeSubTab === 'architecture' ? 'primary' : ''}`}
                        style={{ padding: '8px 16px', fontSize: '12px' }}
                      >
                        Architecture
                      </button>
                    </div>

                    {activeSubTab === 'overview' && (
                      <>
                        <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', marginBottom: '12px' }}>PROJECT OVERVIEW</h4>
                        <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: '1.7' }}>{project.details}</p>
                      </>
                    )}

                    {activeSubTab === 'architecture' && (
                      <>
                        <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', marginBottom: '12px' }}>SYSTEM FLOW ARCHITECTURE</h4>
                        {project.architectureDiagram && (
                          <pre style={{ marginBottom: '20px' }}>
                            <code>{project.architectureDiagram}</code>
                          </pre>
                        )}
                      </>
                    )}
                  </div>
                )}

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
