import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Tag, Search, ChevronDown } from 'lucide-react';
import { useState, useMemo } from 'react';
import SEO from '../components/SEO';
import useBlogPosts from '../hooks/useBlogPosts';

const Blog = () => {
    const { posts: blogPosts, loading } = useBlogPosts();
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = ['All', 'Cybersecurity', 'AI & Technology', 'ESG & Compliance', 'Training'];

    const filteredPosts = useMemo(() => {
        if (!blogPosts) return [];
        return blogPosts.filter(post => {
            const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
            const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (post.tags && post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery, blogPosts]);

    const featuredPosts = blogPosts ? blogPosts.filter(p => p.featured) : [];

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050A14' }}>
                <div style={{ color: '#3B82F6', fontSize: '20px' }}>Loading Insights...</div>
            </div>
        );
    }

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <div>
            <SEO
                title="Blog - GAP Technologies | Insights & Updates"
                description="Stay updated with the latest insights on cybersecurity, AI, ESG compliance, and technology trends from GAP Technologies."
                keywords="GAP Technologies Blog, Cybersecurity News, AI Video Analytics, ESG Updates, Tech Insights Nepal"
            />

            <style>{`
                /* === 3D Approach Viewer Animation (Blog Only) === */
                @keyframes approachViewer {
                    0% {
                        transform: perspective(1200px) translateZ(-400px) scale(0.8);
                        opacity: 0;
                        filter: blur(6px);
                    }
                    40% {
                        filter: blur(2px);
                    }
                    100% {
                        transform: perspective(1200px) translateZ(0) scale(1);
                        opacity: 1;
                        filter: blur(0px);
                    }
                }
                @keyframes heroTitleApproach {
                    0% {
                        transform: perspective(1500px) translateZ(-600px) rotateX(8deg) scale(0.7);
                        opacity: 0;
                        filter: blur(10px);
                        text-shadow: none;
                    }
                    50% {
                        filter: blur(2px);
                        transform: perspective(1500px) translateZ(-100px) rotateX(2deg) scale(0.95);
                    }
                    100% {
                        transform: perspective(1500px) translateZ(0) rotateX(0deg) scale(1);
                        opacity: 1;
                        filter: blur(0px);
                        text-shadow: 0 30px 60px rgba(0,0,0,0.5), 0 15px 30px rgba(59,130,246,0.15);
                    }
                }
                @keyframes subtitleApproach {
                    0% {
                        transform: perspective(1200px) translateZ(-300px) scale(0.85);
                        opacity: 0;
                        filter: blur(6px);
                    }
                    100% {
                        transform: perspective(1200px) translateZ(0) scale(1);
                        opacity: 1;
                        filter: blur(0px);
                        text-shadow: 0 15px 40px rgba(0,0,0,0.3);
                    }
                }
                @keyframes sectionApproach {
                    0% {
                        transform: perspective(1000px) translateZ(-250px) scale(0.88);
                        opacity: 0;
                        filter: blur(4px);
                    }
                    100% {
                        transform: perspective(1000px) translateZ(0) scale(1);
                        opacity: 1;
                        filter: blur(0px);
                    }
                }
                .blog-3d-hero-title {
                    animation: heroTitleApproach 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
                    transform-style: preserve-3d;
                }
                .blog-3d-hero-badge {
                    animation: approachViewer 1s cubic-bezier(0.22, 1, 0.36, 1) 0s both;
                }
                .blog-3d-hero-subtitle {
                    animation: subtitleApproach 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both;
                    transform-style: preserve-3d;
                }
                .blog-3d-shimmer {
                    animation: approachViewer 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.8s both;
                }
                .blog-3d-section-1 {
                    animation: sectionApproach 1s cubic-bezier(0.22, 1, 0.36, 1) 0.9s both;
                    transform-style: preserve-3d;
                }
                .blog-3d-section-2 {
                    animation: sectionApproach 1s cubic-bezier(0.22, 1, 0.36, 1) 1.1s both;
                    transform-style: preserve-3d;
                }
                .blog-3d-section-3 {
                    animation: sectionApproach 1s cubic-bezier(0.22, 1, 0.36, 1) 1.3s both;
                    transform-style: preserve-3d;
                }

                .blog-hero-bg {
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background: radial-gradient(ellipse at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
                                radial-gradient(ellipse at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
                                radial-gradient(ellipse at 50% 80%, rgba(6, 182, 212, 0.08) 0%, transparent 50%);
                    z-index: -1;
                }
                .blog-card {
                    background: rgba(10, 18, 38, 0.6);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 20px;
                    overflow: hidden;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    cursor: pointer;
                    position: relative;
                }
                .blog-card::before {
                    content: '';
                    position: absolute;
                    top: 0; left: 0; right: 0;
                    height: 3px;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                .blog-card:hover {
                    transform: translateY(-8px);
                    border-color: rgba(255, 255, 255, 0.12);
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4),
                                0 0 40px rgba(59, 130, 246, 0.08);
                }
                .blog-card:hover::before {
                    opacity: 1;
                }
                .blog-card:hover .card-arrow {
                    transform: translateX(6px);
                    opacity: 1;
                }
                .card-arrow {
                    transition: all 0.3s ease;
                    opacity: 0.5;
                }
                .featured-card {
                    background: rgba(10, 18, 38, 0.6);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 24px;
                    overflow: hidden;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                }
                .featured-card::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    border-radius: 24px;
                    padding: 1px;
                    background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.2));
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 0.4s ease;
                }
                .featured-card:hover::after { opacity: 1; }
                .featured-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.4);
                }
                .category-btn {
                    padding: 10px 24px;
                    border-radius: 100px;
                    font-size: 14px;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    background: transparent;
                    color: #94A3B8;
                    cursor: pointer;
                    white-space: nowrap;
                }
                .category-btn:hover {
                    border-color: rgba(59, 130, 246, 0.5);
                    color: #fff;
                }
                .category-btn.active {
                    background: linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%);
                    border-color: transparent;
                    color: #fff;
                    box-shadow: 0 4px 20px rgba(59, 130, 246, 0.3);
                }
                .search-box {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    background: rgba(10, 18, 38, 0.6);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 14px;
                    padding: 14px 20px;
                    transition: all 0.3s ease;
                    max-width: 400px;
                    width: 100%;
                }
                .search-box:focus-within {
                    border-color: rgba(59, 130, 246, 0.5);
                    box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
                }
                .search-box input {
                    background: none;
                    border: none;
                    outline: none;
                    color: #fff;
                    font-size: 15px;
                    width: 100%;
                    font-family: 'Inter', sans-serif;
                }
                .search-box input::placeholder {
                    color: #64748B;
                }
                .blog-tag {
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: 6px;
                    font-size: 12px;
                    font-weight: 500;
                    background: rgba(255, 255, 255, 0.05);
                    color: #94a3b8;
                    transition: all 0.2s ease;
                }
                .blog-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 28px;
                }
                .featured-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 28px;
                }
                @media (max-width: 1024px) {
                    .blog-grid { grid-template-columns: repeat(2, 1fr); }
                    .featured-grid { grid-template-columns: 1fr; }
                }
                @media (max-width: 768px) {
                    .blog-grid { grid-template-columns: 1fr; }
                    .filter-bar { flex-direction: column; align-items: stretch !important; }
                    .categories-row { overflow-x: auto; -webkit-overflow-scrolling: touch; padding-bottom: 8px; }
                    .search-box { max-width: 100%; }
                }
                @keyframes shimmer {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }
                .shimmer-line {
                    height: 3px;
                    background: linear-gradient(
                        90deg,
                        transparent 0%,
                        rgba(59, 130, 246, 0.4) 25%,
                        rgba(139, 92, 246, 0.4) 50%,
                        rgba(6, 182, 212, 0.4) 75%,
                        transparent 100%
                    );
                    background-size: 200% 100%;
                    animation: shimmer 3s linear infinite;
                }
            `}</style>

            {/* Hero Section */}
            <section style={{
                position: 'relative',
                paddingTop: '160px',
                paddingBottom: '80px',
                textAlign: 'center',
                overflow: 'hidden',
                minHeight: '50vh',
                display: 'flex',
                alignItems: 'center',
                perspective: '1500px',
            }}>
                <div className="blog-hero-bg" />
                <div className="container">
                    <div style={{ transformStyle: 'preserve-3d' }}>
                        <div className="blog-3d-hero-badge" style={{
                            display: 'inline-block',
                            padding: '8px 20px',
                            borderRadius: '100px',
                            background: 'rgba(59, 130, 246, 0.1)',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                            marginBottom: '28px',
                        }}>
                            <span style={{ fontSize: '14px', fontWeight: 600, color: '#3B82F6', letterSpacing: '1px', textTransform: 'uppercase' }}>
                                Insights & Updates
                            </span>
                        </div>

                        <h1 className="blog-3d-hero-title" style={{
                            fontSize: 'clamp(36px, 6vw, 64px)',
                            fontWeight: 800,
                            marginBottom: '24px',
                            letterSpacing: '-2px',
                            lineHeight: 1.1,
                            background: 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 50%, #c7d2fe 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            GAP Technologies Blog
                        </h1>

                        <p className="blog-3d-hero-subtitle" style={{
                            fontSize: '20px',
                            color: '#94A3B8',
                            maxWidth: '640px',
                            margin: '0 auto',
                            lineHeight: 1.7,
                        }}>
                            Expert insights on cybersecurity, AI, ESG compliance, and emerging technology trends shaping Nepal and beyond.
                        </p>
                    </div>
                </div>
            </section>

            <div className="shimmer-line blog-3d-shimmer" />

            {/* Featured Posts */}
            {featuredPosts.length > 0 && (
                <section className="section blog-3d-section-1" style={{ paddingBottom: '40px' }}>
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                                <div style={{
                                    width: '4px', height: '28px',
                                    background: 'linear-gradient(180deg, #3B82F6, #06B6D4)',
                                    borderRadius: '2px'
                                }} />
                                <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#fff' }}>Featured Articles</h2>
                            </div>

                            <div className="featured-grid">
                                {featuredPosts.map((post, index) => (
                                    <motion.div
                                        key={post.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.15 }}
                                    >
                                        <Link to={`/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <div className="featured-card" style={{ padding: '40px' }}>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
                                                    {/* Category + Meta */}
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                                                        <span style={{
                                                            padding: '6px 16px',
                                                            borderRadius: '8px',
                                                            background: post.categoryColor,
                                                            color: '#fff',
                                                            fontSize: '12px',
                                                            fontWeight: 600,
                                                            letterSpacing: '0.5px',
                                                            textTransform: 'uppercase',
                                                        }}>
                                                            {post.category}
                                                        </span>
                                                        <span style={{
                                                            padding: '6px 14px',
                                                            borderRadius: '8px',
                                                            background: 'rgba(255, 255, 255, 0.06)',
                                                            color: '#94a3b8',
                                                            fontSize: '12px',
                                                            fontWeight: 500,
                                                        }}>
                                                            ⭐ Featured
                                                        </span>
                                                    </div>

                                                    {/* Title */}
                                                    <h3 style={{
                                                        fontSize: '26px',
                                                        fontWeight: 700,
                                                        color: '#fff',
                                                        lineHeight: 1.3,
                                                        letterSpacing: '-0.5px',
                                                    }}>
                                                        {post.title}
                                                    </h3>

                                                    {/* Excerpt */}
                                                    <p style={{
                                                        color: '#94A3B8',
                                                        fontSize: '16px',
                                                        lineHeight: 1.7,
                                                        flex: 1,
                                                    }}>
                                                        {post.excerpt}
                                                    </p>

                                                    {/* Footer */}
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                                            <span style={{ fontSize: '13px', color: '#64748B' }}>{formatDate(post.date)}</span>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                <Clock size={14} style={{ color: '#64748B' }} />
                                                                <span style={{ fontSize: '13px', color: '#64748B' }}>{post.readTime}</span>
                                                            </div>
                                                        </div>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: post.accentColor, fontSize: '14px', fontWeight: 600 }}>
                                                            Read More <ArrowRight size={16} className="card-arrow" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Filter Bar + All Posts */}
            <section className="section blog-3d-section-2" style={{ paddingTop: '40px' }}>
                <div className="container">
                    {/* Filter Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="filter-bar"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '24px',
                            marginBottom: '48px',
                            flexWrap: 'wrap',
                        }}
                    >
                        <div className="categories-row" style={{ display: 'flex', gap: '10px', flexWrap: 'nowrap' }}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="search-box">
                            <Search size={18} style={{ color: '#64748B', flexShrink: 0 }} />
                            <input
                                type="text"
                                placeholder="Search articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </motion.div>

                    {/* Posts Grid */}
                    <div className="blog-grid">
                        {filteredPosts.map((post, index) => (
                            <motion.div
                                key={post.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                            >
                                <Link to={`/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <div
                                        className="blog-card"
                                        style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                                    >
                                        {/* Card Top Accent */}
                                        <div style={{
                                            height: '3px',
                                            background: post.categoryColor,
                                            opacity: 0.6,
                                        }} />

                                        {/* Card Content */}
                                        <div style={{
                                            padding: '28px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            flex: 1,
                                            gap: '16px',
                                        }}>
                                            {/* Category */}
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                                <span style={{
                                                    padding: '5px 14px',
                                                    borderRadius: '6px',
                                                    background: post.categoryColor,
                                                    color: '#fff',
                                                    fontSize: '11px',
                                                    fontWeight: 600,
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.5px',
                                                }}>
                                                    {post.category}
                                                </span>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                    <Clock size={13} style={{ color: '#64748B' }} />
                                                    <span style={{ fontSize: '12px', color: '#64748B' }}>{post.readTime}</span>
                                                </div>
                                            </div>

                                            {/* Title */}
                                            <h3 style={{
                                                fontSize: '19px',
                                                fontWeight: 700,
                                                color: '#fff',
                                                lineHeight: 1.35,
                                                letterSpacing: '-0.3px',
                                            }}>
                                                {post.title}
                                            </h3>

                                            {/* Excerpt */}
                                            <p style={{
                                                color: '#94A3B8',
                                                fontSize: '14px',
                                                lineHeight: 1.65,
                                                flex: 1,
                                            }}>
                                                {post.excerpt}
                                            </p>

                                            {/* Tags */}
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                                {post.tags.slice(0, 3).map(tag => (
                                                    <span key={tag} className="blog-tag">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Footer */}
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                paddingTop: '16px',
                                                borderTop: '1px solid rgba(255,255,255,0.06)',
                                                marginTop: 'auto',
                                            }}>
                                                <div>
                                                    <span style={{ fontSize: '12px', color: '#64748B' }}>{formatDate(post.date)}</span>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: post.accentColor, fontSize: '13px', fontWeight: 600 }}>
                                                    Read <ArrowRight size={14} className="card-arrow" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* Empty State */}
                    {filteredPosts.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{
                                textAlign: 'center',
                                padding: '80px 20px',
                                color: '#64748B',
                            }}
                        >
                            <Search size={48} style={{ marginBottom: '20px', opacity: 0.3 }} />
                            <h3 style={{ fontSize: '20px', color: '#94A3B8', marginBottom: '8px' }}>No articles found</h3>
                            <p style={{ fontSize: '15px' }}>Try adjusting your search or category filter.</p>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="section blog-3d-section-3">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            maxWidth: '700px',
                            margin: '0 auto',
                            textAlign: 'center',
                            padding: '60px 40px',
                            background: 'linear-gradient(180deg, rgba(59,130,246,0.08) 0%, rgba(5,10,20,0) 100%)',
                            borderRadius: '28px',
                            border: '1px solid rgba(59,130,246,0.15)',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '-50%', right: '-20%',
                            width: '300px', height: '300px',
                            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08), transparent 70%)',
                            borderRadius: '50%',
                            pointerEvents: 'none',
                        }} />

                        <h2 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '16px', letterSpacing: '-1px' }}>
                            Stay Ahead of Threats
                        </h2>
                        <p style={{ color: '#94A3B8', fontSize: '16px', marginBottom: '32px', lineHeight: 1.7 }}>
                            Get the latest cybersecurity insights, AI trends, and compliance updates delivered to your inbox.
                        </p>
                        <a
                            href="https://gaptechnologies.co/contact"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                            style={{
                                padding: '16px 36px',
                                fontSize: '16px',
                                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                                borderRadius: '12px',
                            }}
                        >
                            Get in Touch <ArrowRight size={18} />
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Blog;
