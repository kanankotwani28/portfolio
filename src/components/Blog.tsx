import { useState } from 'react';
import { blogPostsData } from '../data/mockData';

import { Calendar, Clock, ChevronRight, Calculator, HardDrive } from 'lucide-react';

export default function Blog() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  
  // Sizing Calculator State
  const [throughput, setThroughput] = useState(50000); // msg/sec
  const [msgSize, setMsgSize] = useState(2); // KB
  const [latencyMax, setLatencyMax] = useState(500); // ms

  const handlePostClick = (id: string) => {
    setSelectedPostId((prev) => (prev === id ? null : id));
  };

  // Calculations
  const calculatedBandwidth = (throughput * msgSize) / 1024; // MB/s
  const recommendedPartitions = Math.max(4, Math.ceil(calculatedBandwidth / 12.5)); // Assumes 12.5MB/s partition max for optimal consumer group speeds
  const sparkBufferSize = Math.ceil((calculatedBandwidth * (latencyMax / 1000)) * 1.5); // MB with safety coefficient

  return (
    <div style={{ textAlign: 'left', margin: '40px 0' }}>
      <h2 className="section-title">SYSTEM_LOGS</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px', maxWidth: '850px' }}>
        Writing is compiling thoughts into human-readable scripts. Below are deep-dive engineering notes about scaling distributed streaming networks, lakehouse storage layers, and deploying Generative AI models.
      </p>

      {/* Main Grid: Left lists posts, Right houses the Big Data calculator */}
      <div className="brutalist-grid-2" style={{ gridTemplateColumns: '2fr 1.2fr', alignItems: 'start', gap: '32px' }}>
        
        {/* Blog Feed list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {blogPostsData.map((post) => {
            const isExpanded = selectedPostId === post.id;
            
            return (
              <div 
                key={post.id} 
                className="brutalist-card hoverable"
                style={{ padding: '24px', cursor: 'pointer' }}
                onClick={() => handlePostClick(post.id)}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                  {post.tags.map((tag) => (
                    <span key={tag} className="brutalist-tag purple" style={{ fontSize: '10px', padding: '1px 6px' }}>
                      {tag}
                    </span>
                  ))}
                  
                  <div style={{ 
                    marginLeft: 'auto', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '12px', 
                    color: 'var(--text-muted)' 
                  }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={12} />
                      {post.publishedDate}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                <h3 style={{ fontSize: '22px', marginBottom: '12px', color: '#000' }}>{post.title}</h3>
                
                <p style={{ 
                  fontSize: '15px', 
                  color: 'var(--text-muted)', 
                  lineHeight: '1.6',
                  marginBottom: isExpanded ? '20px' : '0' 
                }}>
                  {post.description}
                </p>

                {/* Inline reading view expander */}
                {isExpanded ? (
                  <div style={{ 
                    marginTop: '20px', 
                    borderTop: '3px solid var(--border-color)', 
                    paddingTop: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px'
                  }}>
                    {post.content.map((paragraph, idx) => (
                      <p 
                        key={idx} 
                        style={{ fontSize: '16px', color: '#000', lineHeight: '1.7' }}
                        dangerouslySetInnerHTML={{ __html: paragraph }}
                      />
                    ))}
                    <button 
                      className="brutalist-btn" 
                      style={{ padding: '8px 16px', fontSize: '12px', marginTop: '10px', width: 'fit-content' }}
                    >
                      COLLAPSE ARTICLE
                    </button>
                  </div>
                ) : (
                  <div style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '13px',
                    color: 'var(--accent-purple)',
                    marginTop: '16px'
                  }}>
                    <span>READ FULL LOG</span>
                    <ChevronRight size={14} />
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Dynamic Calculator Widget Sidebar */}
        <div className="brutalist-card" style={{ padding: '0px', overflow: 'hidden', position: 'sticky', top: '20px' }}>
          <div className="brutalist-header-band green">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calculator size={18} />
              <span>CAPACITY_CALCULATOR</span>
            </div>
            <HardDrive size={16} />
          </div>

          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>
              KAFKA PARTITION & SPARK BUFFER ESTIMATOR
            </h4>
            
            {/* Throughput slider */}
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', marginBottom: '6px' }}>
                EXPECTED THROUGHPUT: <strong>{throughput.toLocaleString()} msg/sec</strong>
              </label>
              <input 
                type="range" 
                min="1000" 
                max="200000" 
                step="5000"
                value={throughput}
                onChange={(e) => setThroughput(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-purple)' }}
              />
            </div>

            {/* Msg Size Input */}
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', marginBottom: '6px' }}>
                AVG MESSAGE SIZE: <strong>{msgSize} KB</strong>
              </label>
              <input 
                type="range" 
                min="1" 
                max="25" 
                step="1"
                value={msgSize}
                onChange={(e) => setMsgSize(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-purple)' }}
              />
            </div>

            {/* Max Latency input */}
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', marginBottom: '6px' }}>
                MAX BATCH DURATION: <strong>{latencyMax} ms</strong>
              </label>
              <input 
                type="range" 
                min="100" 
                max="2000" 
                step="100"
                value={latencyMax}
                onChange={(e) => setLatencyMax(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-purple)' }}
              />
            </div>

            {/* Calculation output matrix */}
            <div style={{ 
              background: 'var(--bg-primary)', 
              border: '2px solid var(--border-color)', 
              padding: '16px', 
              fontFamily: 'var(--font-mono)', 
              fontSize: '13px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>BANDWIDTH NEEDED:</span>
                <span className="brutalist-tag" style={{ padding: '1px 6px', fontSize: '11px', background: '#fff' }}>
                  {calculatedBandwidth.toFixed(1)} MB/s
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>KAFKA PARTITIONS:</span>
                <span className="brutalist-tag green" style={{ padding: '1px 6px', fontSize: '11px' }}>
                  {recommendedPartitions} Partitions
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>SPARK BUFFER REQ:</span>
                <span className="brutalist-tag orange" style={{ padding: '1px 6px', fontSize: '11px' }}>
                  {sparkBufferSize} MB
                </span>
              </div>
            </div>

            <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              * Partition recommendation assumes a maximum sustained throughput of 12.5 MB/sec per consumer broker partition.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
