import { useState } from 'react';
import { timelineData } from '../data/mockData';
import { Calendar, Briefcase, GraduationCap, Award } from 'lucide-react';

export default function Journey() {
  const [filter, setFilter] = useState<'all' | 'work' | 'school'>('all');

  const filteredTimeline = timelineData.filter((item) => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'work':
        return <Briefcase size={16} />;
      case 'school':
        return <GraduationCap size={16} />;
      default:
        return <Award size={16} />;
    }
  };

  return (
    <div style={{ textAlign: 'left', margin: '40px 0' }}>
      <h2 className="section-title">ENGINEERING PATH</h2>
      
      {/* Category filters */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '32px' }}>
        <button 
          className={`brutalist-btn ${filter === 'all' ? 'primary' : ''}`} 
          style={{ padding: '8px 16px', fontSize: '13px' }}
          onClick={() => setFilter('all')}
        >
          [ALL]
        </button>
        <button 
          className={`brutalist-btn ${filter === 'work' ? 'primary' : ''}`} 
          style={{ padding: '8px 16px', fontSize: '13px' }}
          onClick={() => setFilter('work')}
        >
          [EXPERIENCE]
        </button>
        <button 
          className={`brutalist-btn ${filter === 'school' ? 'primary' : ''}`} 
          style={{ padding: '8px 16px', fontSize: '13px' }}
          onClick={() => setFilter('school')}
        >
          [EDUCATION]
        </button>
      </div>

      {/* Vertical Timeline */}
      <div className="timeline">
        {filteredTimeline.map((item) => (
          <div key={item.id} className="timeline-item">
            {/* Custom Dot */}
            <div className={`timeline-dot ${item.type}`}></div>
            
            {/* Timeline content card */}
            <div className="brutalist-card hoverable" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>
                  <span style={{ 
                    display: 'inline-flex', 
                    padding: '6px', 
                    background: item.type === 'work' ? 'var(--accent-purple-light)' : 'var(--accent-green)',
                    border: '2px solid #000',
                    color: '#000'
                  }}>
                    {getIcon(item.type)}
                  </span>
                  <span style={{ fontSize: '18px' }}>{item.title}</span>
                </div>
                
                {/* Period tag */}
                <div className="brutalist-tag orange" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
                  <Calendar size={12} />
                  <span>{item.period}</span>
                </div>
              </div>

              <h4 style={{ 
                fontFamily: 'var(--font-mono)', 
                fontSize: '14px', 
                color: 'var(--accent-purple)', 
                marginBottom: '12px',
                fontWeight: 700
              }}>
                {item.subtitle}
              </h4>
              
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                {item.details}
              </p>

              {/* Technologies used tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {item.tags.map((tag) => (
                  <span key={tag} className="brutalist-tag" style={{ fontSize: '11px', padding: '2px 8px' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
