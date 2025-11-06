import React, { useState, useMemo, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './CodeModal.css';

const CodeModal = ({ component, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  // Normalize component data to support both old and new format
  const languages = useMemo(() => {
    // New format: component.languages is an object with language keys
    if (component.languages && typeof component.languages === 'object') {
      return Object.entries(component.languages).map(([lang, code]) => ({
        name: lang,
        code: code
      }));
    }
    // Old format: single sourceCode and language
    if (component.sourceCode) {
      return [{
        name: component.language || 'React/JSX',
        code: component.sourceCode
      }];
    }
    return [];
  }, [component]);

  // Set initial selected language
  useEffect(() => {
    if (languages.length > 0 && !selectedLanguage) {
      setSelectedLanguage(languages[0].name);
    }
  }, [languages, selectedLanguage]);

  const currentCode = useMemo(() => {
    const lang = languages.find(l => l.name === selectedLanguage);
    return lang ? lang.code : (languages[0]?.code || '');
  }, [languages, selectedLanguage]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!component) return null;

  // Determine language for syntax highlighting
  const getSyntaxLanguage = (langName) => {
    const lang = langName.toLowerCase();
    if (lang.includes('jsx') || lang.includes('react')) return 'jsx';
    if (lang.includes('javascript') || lang.includes('js')) return 'javascript';
    if (lang.includes('typescript') || lang.includes('ts')) return 'typescript';
    if (lang.includes('python') || lang.includes('py')) return 'python';
    if (lang.includes('css')) return 'css';
    if (lang.includes('html')) return 'html';
    if (lang.includes('java')) return 'java';
    if (lang.includes('cpp') || lang.includes('c++')) return 'cpp';
    if (lang.includes('c#')) return 'csharp';
    if (lang.includes('go')) return 'go';
    if (lang.includes('rust')) return 'rust';
    return 'javascript'; // Default
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{component.name}</h2>
            {languages.length === 1 && (
              <span className="modal-language">{languages[0].name}</span>
            )}
          </div>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="code-header">
            <span className="code-label">Source Code</span>
            <button 
              className={`copy-button ${copied ? 'copied' : ''}`}
              onClick={copyToClipboard}
            >
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
          </div>
          
          {languages.length > 1 && (
            <div className="language-tabs">
              {languages.map((lang) => (
                <button
                  key={lang.name}
                  className={`language-tab ${selectedLanguage === lang.name ? 'active' : ''}`}
                  onClick={() => setSelectedLanguage(lang.name)}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          )}

          <div className="code-block-wrapper">
            <SyntaxHighlighter
              language={getSyntaxLanguage(selectedLanguage || languages[0]?.name || '')}
              style={vscDarkPlus}
              customStyle={{
                margin: 0,
                borderRadius: '8px',
                padding: '1.5rem',
                fontSize: '0.875rem',
                lineHeight: '1.6'
              }}
            >
              {currentCode}
            </SyntaxHighlighter>
          </div>
          {component.description && (
            <div className="component-description">
              <h3>Description</h3>
              <p>{component.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeModal;

