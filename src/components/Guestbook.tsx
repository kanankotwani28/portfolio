import { useState, useEffect } from 'react';
import { initialTestimonials } from '../data/mockData';
import type { Testimonial } from '../types';
import { Send, MessageSquare, Layers, Smile } from 'lucide-react';

export default function Guestbook() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState<'Recruiter' | 'Developer' | 'AI Agent' | 'Visitor'>('Developer');
  const [content, setContent] = useState('');
  const [avatarColor, setAvatarColor] = useState('var(--accent-purple-light)');
  const [successMsg, setSuccessMsg] = useState(false);

  // Colors available for selection
  const colorOptions = [
    { value: 'var(--accent-purple-light)', name: 'Purple' },
    { value: 'var(--accent-orange-light)', name: 'Orange' },
    { value: 'var(--accent-green)', name: 'Lime' },
    { value: 'var(--accent-yellow)', name: 'Yellow' },
    { value: 'var(--accent-cyan)', name: 'Cyan' }
  ];

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem('kanan_portfolio_guestbook');
    if (stored) {
      try {
        setTestimonials(JSON.parse(stored));
      } catch (e) {
        setTestimonials(initialTestimonials);
      }
    } else {
      setTestimonials(initialTestimonials);
      localStorage.setItem('kanan_portfolio_guestbook', JSON.stringify(initialTestimonials));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    const newTestimonial: Testimonial = {
      id: `test-${Date.now()}`,
      name: name.trim(),
      role,
      content: content.trim(),
      avatarColor,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    };

    const updated = [newTestimonial, ...testimonials];
    setTestimonials(updated);
    localStorage.setItem('kanan_portfolio_guestbook', JSON.stringify(updated));

    // Clear form
    setName('');
    setContent('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <div style={{ textAlign: 'left', margin: '40px 0' }}>
      
      {/* Social Sticker Deck */}
      <h2 className="section-title">CONNECT_LINKS</h2>
      
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '20px', 
        marginBottom: '48px',
        background: 'var(--bg-secondary)',
        border: '3px solid var(--border-color)',
        padding: '24px',
        boxShadow: '4px 4px 0px #000'
      }}>
        
        {/* LinkedIn */}
        <a 
          href="https://www.linkedin.com/in/kanankotwani" 
          target="_blank" 
          rel="noopener noreferrer"
          className="sticker" 
          style={{ transform: 'rotate(-1.5deg)', background: '#dbeafe', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <svg style={{ width: '20px', height: '20px', fill: '#0077b5' }} viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          <span>LINKEDIN //</span>
        </a>

        {/* GitHub */}
        <a 
          href="https://github.com/kanankotwani28" 
          target="_blank" 
          rel="noopener noreferrer"
          className="sticker" 
          style={{ transform: 'rotate(2deg)', background: '#f3f4f6', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <svg style={{ width: '20px', height: '20px', fill: '#000' }} viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          <span>GITHUB //</span>
        </a>

        {/* LeetCode */}
        <a 
          href="https://leetcode.com/u/kanankotwani28/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="sticker" 
          style={{ transform: 'rotate(-2.5deg)', background: '#fef3c7', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Smile size={20} color="#ffa116" />
          <span>LEETCODE //</span>
        </a>

        {/* Instagram */}
        <a 
          href="https://instagram.com/kanankotwani" 
          target="_blank" 
          rel="noopener noreferrer"
          className="sticker" 
          style={{ transform: 'rotate(1deg)', background: '#fce7f3', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <svg style={{ width: '20px', height: '20px', fill: '#e1306c' }} viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          <span>INSTAGRAM //</span>
        </a>

      </div>

      {/* Guestbook Section */}
      <h2 className="section-title">PEER_REVIEWS_WALL</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px', maxWidth: '800px' }}>
        Want to leave a testimonial, review, or simply say hi? Fill out the brutalist card below to inject your record onto my live localized peer-board database!
      </p>

      <div className="brutalist-grid-2" style={{ gridTemplateColumns: '1fr 1.6fr', gap: '32px', alignItems: 'start' }}>
        
        {/* Left Form Panel */}
        <div className="brutalist-card">
          <div className="brutalist-header-band orange" style={{ margin: '-24px -24px 20px -24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={16} />
              <span>RECORD_INJECTOR</span>
            </div>
            <Layers size={16} />
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Input Name */}
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 'bold', marginBottom: '6px' }}>
                YOUR NAME / HANDLE:
              </label>
              <input 
                type="text" 
                placeholder="e.g. Jane Doe"
                className="brutalist-input"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Select Role */}
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 'bold', marginBottom: '6px' }}>
                YOUR ROLE:
              </label>
              <select 
                className="brutalist-select"
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
              >
                <option value="Developer">Software Developer</option>
                <option value="Recruiter">Technical Recruiter</option>
                <option value="AI Agent">AI Agent / LLM</option>
                <option value="Visitor">Casual Visitor</option>
              </select>
            </div>

            {/* Color Swatch Selector */}
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 'bold', marginBottom: '6px' }}>
                BOARD CARD BG COLOR:
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {colorOptions.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setAvatarColor(c.value)}
                    style={{ 
                      width: '24px', 
                      height: '24px', 
                      background: c.value, 
                      border: avatarColor === c.value ? '3px solid #000' : '1px solid #777',
                      cursor: 'pointer' 
                    }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Testimonial Content */}
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 'bold', marginBottom: '6px' }}>
                YOUR FEEDBACK / TESTIMONIAL:
              </label>
              <textarea 
                placeholder="Write a testimonial, coding feedback, or system review..."
                className="brutalist-textarea"
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            {/* Success Message Banner */}
            {successMsg && (
              <div className="brutalist-tag green" style={{ width: '100%', padding: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                [SUCCESS] // RECORD SUCCESSFULLY INJECTED!
              </div>
            )}

            <button type="submit" className="brutalist-btn primary" style={{ justifyContent: 'center' }}>
              <Send size={16} />
              <span>INJECT_RECORD</span>
            </button>

          </form>
        </div>

        {/* Right Testimonial Grid Board */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', maxHeight: '550px', overflowY: 'auto', paddingRight: '6px' }}>
          {testimonials.map((test) => (
            <div 
              key={test.id} 
              className="brutalist-card hoverable"
              style={{ 
                padding: '20px', 
                backgroundColor: test.avatarColor,
                color: '#000', // Text color remains dark for optimal contrast on bright colors
                boxShadow: '4px 4px 0px #000'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    background: '#000',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 'bold',
                    fontSize: '14px'
                  }}>
                    {test.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 style={{ color: '#000', fontSize: '16px', fontWeight: 800 }}>{test.name}</h4>
                    <span className="brutalist-tag" style={{ fontSize: '9px', padding: '1px 5px', background: '#fff', border: '1px solid #000', color: '#000' }}>
                      {test.role}
                    </span>
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#333' }}>
                  {test.date}
                </span>
              </div>
              <p style={{ fontSize: '14px', color: '#111', fontStyle: 'italic', lineHeight: '1.5' }}>
                "{test.content}"
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
