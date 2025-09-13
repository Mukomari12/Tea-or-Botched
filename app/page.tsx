'use client';

import { useState } from 'react';

type Verdict = 'tea' | 'botched' | null;

export default function Home() {
  const [text, setText] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text.trim() && !image) {
      alert('Please enter some text or select an image');
      return;
    }

    setLoading(true);
    setVerdict(null);

    try {
      const formData = new FormData();
      if (text.trim()) formData.append('text', text.trim());
      if (image) formData.append('image', image);

      const response = await fetch('/api/judge', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (response.ok) {
        setVerdict(data.verdict);
      } else {
        alert(data.error || 'Something went wrong');
      }
    } catch (error) {
      alert('Failed to get judgment');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setText('');
    setImage(null);
    setImagePreview(null);
    setVerdict(null);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        maxWidth: '500px',
        width: '100%',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          background: 'linear-gradient(45deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '10px'
        }}>
          Tea or Botched
        </h1>
        
        <p style={{
          color: '#666',
          marginBottom: '30px',
          fontSize: '1.1rem'
        }}>
          Share a thought or image. Get the brutal truth.
        </p>

        <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Drop your hottest take... (160 chars max)"
            maxLength={160}
            style={{
              width: '100%',
              minHeight: '100px',
              padding: '15px',
              borderRadius: '12px',
              border: '2px solid #e1e5e9',
              fontSize: '16px',
              marginBottom: '20px',
              resize: 'vertical',
              outline: 'none',
              transition: 'border-color 0.2s',
              boxSizing: 'border-box'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
          />

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              color: '#666',
              fontSize: '14px'
            }}>
              Or upload an image:
            </label>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageChange}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: '2px dashed #e1e5e9',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            />
          </div>

          {imagePreview && (
            <div style={{ marginBottom: '20px' }}>
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  maxWidth: '200px',
                  maxHeight: '200px',
                  borderRadius: '8px',
                  objectFit: 'cover'
                }}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading || (!text.trim() && !image)}
            style={{
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '25px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading || (!text.trim() && !image) ? 0.6 : 1,
              transition: 'all 0.2s',
              minWidth: '120px'
            }}
          >
            {loading ? 'Judging...' : 'Judge It'}
          </button>
        </form>

        {verdict && (
          <div style={{
            padding: '20px',
            borderRadius: '15px',
            marginBottom: '20px',
            background: verdict === 'tea' 
              ? 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
              : 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
            animation: 'fadeIn 0.5s ease-in'
          }}>
            <div style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: verdict === 'tea' ? '#2d5a41' : '#8b2635',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              {verdict}
            </div>
            <div style={{
              fontSize: '1.2rem',
              color: verdict === 'tea' ? '#2d5a41' : '#8b2635',
              marginTop: '5px'
            }}>
              {verdict === 'tea' ? '✨ Absolutely serving' : '💀 This ain\'t it'}
            </div>
          </div>
        )}

        {verdict && (
          <button
            onClick={handleReset}
            style={{
              background: 'transparent',
              color: '#667eea',
              border: '2px solid #667eea',
              padding: '10px 20px',
              borderRadius: '20px',
              fontSize: '14px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#667eea';
              e.currentTarget.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#667eea';
            }}
          >
            Judge Another
          </button>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
