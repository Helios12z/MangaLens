import React, { useState, useRef, useCallback } from 'react';
import '../AppUI/translatepage.css';

export default function TranslatePage() {
    const [url, setUrl] = useState('');
    const [files, setFiles] = useState([]);
    const [dragOver, setDragOver] = useState(false);
    const [toast, setToast] = useState(null);
    const fileInputRef = useRef(null);

    const showToast = useCallback((message, icon = '🚀') => {
        setToast({ message, icon });
        setTimeout(() => setToast(null), 3000);
    }, []);

    const handleUrlSubmit = (e) => {
        e.preventDefault();
        if (!url.trim()) {
            showToast('Please enter a manga URL', '⚠️');
            return;
        }
        showToast('AI Translation coming soon! Stay tuned.', '🔮');
    };

    const handleFiles = useCallback((newFiles) => {
        const imageFiles = Array.from(newFiles).filter(f => f.type.startsWith('image/'));
        if (imageFiles.length === 0) {
            showToast('Please upload image files only', '⚠️');
            return;
        }

        const fileObjects = imageFiles.map(file => ({
            file,
            id: Math.random().toString(36).substr(2, 9),
            preview: URL.createObjectURL(file),
        }));

        setFiles(prev => [...prev, ...fileObjects]);
    }, [showToast]);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
    }, [handleFiles]);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setDragOver(false);
    }, []);

    const removeFile = useCallback((id) => {
        setFiles(prev => {
            const removed = prev.find(f => f.id === id);
            if (removed) URL.revokeObjectURL(removed.preview);
            return prev.filter(f => f.id !== id);
        });
    }, []);

    const handleUploadTranslate = () => {
        if (files.length === 0) {
            showToast('Please upload manga pages first', '⚠️');
            return;
        }
        showToast(`${files.length} page(s) ready — AI Translation coming soon!`, '🔮');
    };

    return (
        <div className="translate-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-badge">✨ AI-Powered Translation</div>
                <h1 className="hero-title">
                    Translate Any Manga<br />
                    <span className="gradient-text">Instantly</span>
                </h1>
                <p className="hero-subtitle">
                    Paste a manga URL from any website or upload your own pages.
                    Our AI will handle the translation seamlessly.
                </p>
            </section>

            {/* Input Cards */}
            <div className="input-cards">
                {/* URL Input Card */}
                <div className="input-card">
                    <div className="card-header">
                        <div className="card-icon">🔗</div>
                        <div className="card-header-text">
                            <h3>Paste Manga URL</h3>
                            <p>From any supported manga website</p>
                        </div>
                    </div>
                    <form onSubmit={handleUrlSubmit}>
                        <div className="url-input-group">
                            <input
                                type="url"
                                className="url-input"
                                placeholder="https://manga-site.com/chapter/..."
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                id="manga-url-input"
                            />
                            <button type="submit" className="translate-btn" id="url-translate-btn">
                                Translate
                            </button>
                        </div>
                    </form>
                    <div className="url-supported">
                        <span>MangaDex</span>
                        <span>RawKuma</span>
                        <span>WebtoonScan</span>
                        <span>SenManga</span>
                        <span>+ More</span>
                    </div>
                </div>

                {/* Upload Card */}
                <div className="input-card">
                    <div className="card-header">
                        <div className="card-icon">📤</div>
                        <div className="card-header-text">
                            <h3>Upload Pages</h3>
                            <p>Drag & drop or browse your files</p>
                        </div>
                    </div>
                    <div
                        className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onClick={() => fileInputRef.current?.click()}
                        id="drop-zone"
                    >
                        <div className="drop-zone-icon">☁️</div>
                        <div className="drop-zone-text">Drop manga pages here</div>
                        <div className="drop-zone-hint">PNG, JPG, WEBP — up to 50MB each</div>
                        <button
                            type="button"
                            className="browse-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                fileInputRef.current?.click();
                            }}
                        >
                            Browse Files
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            style={{ display: 'none' }}
                            accept="image/*"
                            multiple
                            onChange={(e) => handleFiles(e.target.files)}
                            id="file-input"
                        />
                    </div>

                    {files.length > 0 && (
                        <>
                            <div className="upload-preview">
                                {files.map((f) => (
                                    <div key={f.id} className="preview-thumb">
                                        <img src={f.preview} alt="Preview" />
                                        <button
                                            className="preview-remove"
                                            onClick={() => removeFile(f.id)}
                                            aria-label="Remove file"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <button
                                className="upload-translate-btn"
                                onClick={handleUploadTranslate}
                                id="upload-translate-btn"
                            >
                                Translate {files.length} Page{files.length > 1 ? 's' : ''}
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* How It Works */}
            <section className="how-section">
                <h2 className="section-title">How It Works</h2>
                <p className="section-subtitle">Three simple steps to read manga in your language</p>
                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-number">1</div>
                        <div className="step-icon">📎</div>
                        <h4>Upload or Paste</h4>
                        <p>Provide manga pages via URL from a supported site, or upload images directly from your device.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <div className="step-icon">🤖</div>
                        <h4>AI Translates</h4>
                        <p>Our AI detects text in speech bubbles, translates it, and redraws the text naturally into the panels.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <div className="step-icon">📖</div>
                        <h4>Read & Enjoy</h4>
                        <p>View the translated manga pages instantly in your browser. Download them or share with friends.</p>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features-section">
                <h2 className="section-title">Why MangaLens?</h2>
                <p className="section-subtitle">Built for manga lovers, powered by cutting-edge AI</p>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h4>Lightning Fast</h4>
                        <p>Translate full chapters in seconds, not minutes. Optimized pipeline for speed.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🎯</div>
                        <h4>High Accuracy</h4>
                        <p>Context-aware translations that preserve the original meaning and tone of the story.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🌍</div>
                        <h4>50+ Languages</h4>
                        <p>Translate from Japanese, Korean, Chinese, and more into any major language.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🖼️</div>
                        <h4>Clean Redraw</h4>
                        <p>AI inpaints the original text and redraws translated text with matching fonts and styles.</p>
                    </div>
                </div>
            </section>

            {/* Toast */}
            {toast && (
                <div className="toast" role="status">
                    <span>{toast.icon}</span>
                    <span>{toast.message}</span>
                </div>
            )}
        </div>
    );
}
