import { useState } from 'react';
import { dsaProblemsData } from '../data/mockData';

import { Search, ExternalLink, Copy, Check, Hash, Award } from 'lucide-react';

export default function DSAHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'all' | 'LeetCode' | 'Codeforces' | 'AtCoder' | 'CodeChef'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'Easy' | 'Medium' | 'Hard'>('all');
  const [selectedProblemId, setSelectedProblemId] = useState<string>(dsaProblemsData[0].id);
  const [copiedId, setCopiedId] = useState<boolean>(false);

  // Filters calculation
  const filteredProblems = dsaProblemsData.filter((prob) => {
    const matchesSearch = prob.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prob.statement.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prob.timeComplexity.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPlatform = platformFilter === 'all' ? true : prob.platform === platformFilter;
    const matchesDifficulty = difficultyFilter === 'all' ? true : prob.difficulty === difficultyFilter;
    
    return matchesSearch && matchesPlatform && matchesDifficulty;
  });

  const selectedProblem = dsaProblemsData.find((p) => p.id === selectedProblemId) || dsaProblemsData[0];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code.replace(/<[^>]*>/g, '')); // Strip html spans for pure copying
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const getPlatformClass = (platform: string) => {
    switch (platform) {
      case 'LeetCode': return 'orange';
      case 'Codeforces': return 'purple';
      case 'AtCoder': return 'cyan';
      default: return 'green';
    }
  };

  const getDifficultyClass = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'green';
      case 'Medium': return 'yellow';
      default: return 'orange'; // Hard
    }
  };

  return (
    <div style={{ textAlign: 'left', margin: '40px 0' }}>
      <h2 className="section-title">THE_DSA_HUB</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px', maxWidth: '800px' }}>
        Algorithmic efficiency is the foundation of high-scale Big Data pipelines. Below is a curated collection of my competitive programming solutions with structural explanations, Big-O complexities, and optimized implementations.
      </p>

      {/* Search & Filter Controls */}
      <div className="brutalist-card" style={{ padding: '20px', marginBottom: '32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
          
          {/* Search bar input */}
          <div style={{ position: 'relative', width: '100%' }}>
            <Search 
              size={18} 
              style={{ position: 'absolute', left: '14px', top: '16px', color: 'var(--text-muted)' }} 
            />
            <input 
              type="text" 
              placeholder="Search problems by name, keywords, complexity..."
              className="brutalist-input"
              style={{ paddingLeft: '44px' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Quick Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            
            {/* Platforms */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '12px', marginRight: '6px', alignSelf: 'center' }}>
                PLATFORM:
              </span>
              {(['all', 'LeetCode', 'Codeforces', 'AtCoder'] as const).map((plat) => (
                <button
                  key={plat}
                  className={`brutalist-btn ${platformFilter === plat ? 'primary' : ''}`}
                  style={{ padding: '4px 10px', fontSize: '11px', textTransform: 'uppercase' }}
                  onClick={() => setPlatformFilter(plat)}
                >
                  [{plat}]
                </button>
              ))}
            </div>

            {/* Difficulties */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginLeft: 'auto' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '12px', marginRight: '6px', alignSelf: 'center' }}>
                DIFFICULTY:
              </span>
              {(['all', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                <button
                  key={diff}
                  className={`brutalist-btn ${difficultyFilter === diff ? 'primary' : ''}`}
                  style={{ padding: '4px 10px', fontSize: '11px', textTransform: 'uppercase' }}
                  onClick={() => setDifficultyFilter(diff)}
                >
                  [{diff}]
                </button>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* Interactive Split Pane Layout */}
      <div className="brutalist-grid-2" style={{ gridTemplateColumns: 'minmax(280px, 1fr) 2fr', alignItems: 'start', gap: '32px' }}>
        
        {/* Left Side: Directory problem list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '600px', overflowY: 'auto', paddingRight: '6px' }}>
          {filteredProblems.length === 0 ? (
            <div className="brutalist-card" style={{ padding: '20px', textAlign: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '14px' }}>NO_PROBLEMS_FOUND //</span>
            </div>
          ) : (
            filteredProblems.map((prob) => (
              <div 
                key={prob.id}
                onClick={() => setSelectedProblemId(prob.id)}
                className={`brutalist-card interactive ${selectedProblemId === prob.id ? 'active' : ''}`}
                style={{ 
                  padding: '16px', 
                  cursor: 'pointer',
                  border: '3px solid var(--border-color)',
                  backgroundColor: selectedProblemId === prob.id ? 'var(--accent-purple-light)' : 'var(--bg-secondary)',
                  boxShadow: selectedProblemId === prob.id ? '3px 3px 0px #000' : '4px 4px 0px #000'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className={`brutalist-tag ${getPlatformClass(prob.platform)}`} style={{ fontSize: '10px', padding: '1px 6px' }}>
                    {prob.platform}
                  </span>
                  <span className={`brutalist-tag ${getDifficultyClass(prob.difficulty)}`} style={{ fontSize: '10px', padding: '1px 6px' }}>
                    {prob.difficulty}
                  </span>
                </div>
                <h4 style={{ fontSize: '15px', color: '#000', margin: '4px 0' }}>{prob.title}</h4>
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                  <span className="brutalist-tag" style={{ fontSize: '9px', padding: '1px 4px', background: '#fff' }}>
                    {prob.timeComplexity.split(' ')[0]}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Side: Detailed analysis panel */}
        {selectedProblem && (
          <div className="brutalist-card" style={{ padding: '0px', overflow: 'hidden' }}>
            {/* Header band */}
            <div className="brutalist-header-band">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Hash size={16} />
                <span>{selectedProblem.platform} // CODE_COMPILER</span>
              </div>
              <a 
                href={selectedProblem.problemUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#fff', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}
              >
                <span>OPEN_ORIGINAL</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Problem Details Body */}
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '24px' }}>{selectedProblem.title}</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span className={`brutalist-tag ${getDifficultyClass(selectedProblem.difficulty)}`}>
                    {selectedProblem.difficulty}
                  </span>
                </div>
              </div>

              {/* Time and Space Complexity */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
                <div className="brutalist-tag purple" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span>TIME:</span>
                  <strong>{selectedProblem.timeComplexity}</strong>
                </div>
                <div className="brutalist-tag orange" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span>SPACE:</span>
                  <strong>{selectedProblem.spaceComplexity}</strong>
                </div>
              </div>

              {/* Statement */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', marginBottom: '8px' }}>
                  PROBLEM STATEMENT:
                </h4>
                <div style={{ 
                  background: 'var(--bg-primary)', 
                  border: '2px solid var(--border-color)', 
                  padding: '16px', 
                  fontFamily: 'var(--font-sans)', 
                  fontSize: '15px',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6'
                }}>
                  {selectedProblem.statement}
                </div>
              </div>

              {/* Intuition / Approach steps */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', marginBottom: '8px' }}>
                  ALGORITHMIC INTUITION & STEPS:
                </h4>
                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedProblem.approach.map((step, idx) => (
                    <li key={idx} style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Copyable Code Solution Panel */}
              <div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  background: '#222',
                  border: '2px solid var(--border-color)',
                  borderBottom: 'none',
                  padding: '8px 16px',
                  color: '#ccc',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Award size={14} />
                    <span>solution.{selectedProblem.language === 'cpp' ? 'cpp' : 'py'}</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(selectedProblem.codeSolution)}
                    className="brutalist-btn"
                    style={{ 
                      padding: '4px 8px', 
                      fontSize: '11px', 
                      background: copiedId ? 'var(--accent-green)' : '#fff',
                      color: '#000',
                      boxShadow: 'none',
                      border: '1.5px solid #000'
                    }}
                  >
                    {copiedId ? (
                      <>
                        <Check size={12} />
                        <span>COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>COPY_CODE</span>
                      </>
                    )}
                  </button>
                </div>
                
                {/* Preformatted highlight code container */}
                <pre>
                  <code dangerouslySetInnerHTML={{ __html: selectedProblem.codeSolution }}></code>
                </pre>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
