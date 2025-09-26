import React, { useState } from 'react';
import { Controlled as CodeMirror } from 'react-codemirror2';
import ReactMarkdown from 'react-markdown';

import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/material.css';
import 'codemirror/mode/javascript/javascript';

function PostQuestion({ user }) {
  const [code, setCode] = useState('');
  const [markdown, setMarkdown] = useState('');

  if (!user) {
    return <p style={{ textAlign: 'center', marginTop: 50 }}>Please <a href="/login">login</a> to post questions.</p>;
  }

  return (
    <div style={{ maxWidth: 800, margin: '30px auto', padding: 25, background: 'white', borderRadius: 10, boxShadow: '0 3px 14px rgba(0,0,0,0.1)' }}>
      <h2>Post Your Question</h2>

      <div style={{ marginBottom: 20 }}>
        <h4>Write your question in Markdown:</h4>
        <textarea
          style={{ width: '100%', height: 140, padding: 10, borderRadius: 6, border: '1px solid #bbb', fontSize: '1rem', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          placeholder="Write markdown here..."
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <h4>Write your code:</h4>
        <CodeMirror
          value={code}
          options={{
            mode: 'javascript',
            theme: 'material',
            lineNumbers: true,
          }}
          onBeforeChange={(editor, data, value) => {
            setCode(value);
          }}
        />
      </div>

      <div>
        <h4>Markdown Preview:</h4>
        <div style={{ border: '1px solid #ddd', background: '#f9f9f9', minHeight: 120, padding: 12, borderRadius: 8 }}>
          <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>
      </div>

      {user.isPremium ? (
        <div style={{ marginTop: 30, background: '#e0f7ff', padding: 20, borderRadius: 8, border: '1px solid #00aaff' }}>
          <h4>Premium Extras</h4>
          <ul>
            <li>Access to analytics dashboard (coming soon)</li>
            <li>Custom themes and banners</li>
            <li>Priority support</li>
          </ul>
          <button style={{ marginTop: 10, background: '#0077cc', color: 'white', padding: '8px 18px', borderRadius: 6, fontWeight: 600 }}>
            Open Analytics Dashboard
          </button>
        </div>
      ) : (
        <p style={{ marginTop: 30, fontStyle: 'italic', color: '#cc3300' }}>
          Upgrade to Premium to unlock additional features!
        </p>
      )}
    </div>
  );
}

export default PostQuestion;
