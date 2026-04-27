import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, User, Tag, Share2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import useBlogPosts from '../hooks/useBlogPosts';

const BlogPost = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { posts: blogPosts, loading } = useBlogPosts();

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050A14' }}>
                <div style={{ color: '#3B82F6', fontSize: '20px' }}>Loading Article...</div>
            </div>
        );
    }

    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '24px',
                textAlign: 'center',
                padding: '20px',
            }}>
                <h1 style={{ fontSize: '48px', fontWeight: 800, background: 'var(--gradient-metallic-blue)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    404
                </h1>
                <p style={{ color: '#94A3B8', fontSize: '18px' }}>This article doesn't exist or has been moved.</p>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '12px' }}>
                    <ArrowLeft size={18} /> Back to Blog
                </Link>
            </div>
        );
    }

    const currentIndex = blogPosts.findIndex(p => p.slug === slug);
    const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
    const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

    const relatedPosts = blogPosts
        .filter(p => p.id !== post.id && p.category === post.category)
        .slice(0, 2);

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    const renderContent = (content) => {
        const lines = content.trim().split('\n');
        const elements = [];
        let listItems = [];

        const flushList = () => {
            if (listItems.length > 0) {
                elements.push(
                    <ul key={`list-${elements.length}`} style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '20px 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                    }}>
                        {listItems.map((item, i) => (
                            <li key={i} style={{
                                display: 'flex',
                                gap: '12px',
                                padding: '12px 16px',
                                background: 'rgba(255,255,255,0.03)',
                                borderRadius: '10px',
                                borderLeft: `3px solid ${post.accentColor}`,
                                color: '#cbd5e1',
                                fontSize: '16px',
                                lineHeight: 1.7,
                            }}
                                dangerouslySetInnerHTML={{ __html: item }}
                            />
                        ))}
                    </ul>
                );
                listItems = [];
            }
        };

        lines.forEach((line, i) => {
            const trimmed = line.trim();
            if (!trimmed) {
                flushList();
                return;
            }

            if (trimmed.startsWith('## ')) {
                flushList();
                elements.push(
                    <h2 key={i} style={{
                        fontSize: '28px',
                        fontWeight: 700,
                        color: '#fff',
                        marginTop: '48px',
                        marginBottom: '20px',
                        letterSpacing: '-0.5px',
                        position: 'relative',
                        paddingLeft: '20px',
                    }}>
                        <span style={{
                            position: 'absolute',
                            left: 0,
                            top: '4px',
                            width: '4px',
                            height: '28px',
                            background: post.categoryColor,
                            borderRadius: '2px',
                        }} />
                        {trimmed.replace('## ', '')}
                    </h2>
                );
            } else if (trimmed.startsWith('### ')) {
                flushList();
                elements.push(
                    <h3 key={i} style={{
                        fontSize: '22px',
                        fontWeight: 600,
                        color: '#e2e8f0',
                        marginTop: '36px',
                        marginBottom: '16px',
                        letterSpacing: '-0.3px',
                    }}>
                        {trimmed.replace('### ', '')}
                    </h3>
                );
            } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                listItems.push(trimmed.replace(/^[-*]\s*/, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'));
            } else if (/^\d+\./.test(trimmed)) {
                listItems.push(trimmed.replace(/^\d+\.\s*/, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'));
            } else if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                flushList();
                elements.push(
                    <p key={i} style={{
                        color: '#e2e8f0',
                        fontSize: '17px',
                        fontWeight: 600,
                        lineHeight: 1.8,
                        marginTop: '24px',
                        marginBottom: '8px',
                    }}>
                        {trimmed.replace(/\*\*/g, '')}
                    </p>
                );
            } else {
                flushList();
                const processedLine = trimmed.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #e2e8f0; font-weight: 600;">$1</strong>');
                elements.push(
                    <p key={i} style={{
                        color: '#94A3B8',
                        fontSize: '17px',
                        lineHeight: 1.85,
                        marginBottom: '16px',
                    }}
                        dangerouslySetInnerHTML={{ __html: processedLine }}
                    />
                );
            }
        });

        flushList();
        return elements;
    };

    return (
        <div>
            <SEO
                title={`${post.title} - GAP Technologies Blog`}
                description={post.excerpt}
                keywords={post.tags.join(', ')}
            />

            <style>{`
                .post-hero-bg {
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background: radial-gradient(ellipse at 30% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 60%),
                                radial-gradient(ellipse at 70% 70%, ${post.accentColor}15 0%, transparent 50%);
                    z-index: -1;
                }
                .back-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    color: #94a3b8;
                    font-size: 14px;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    cursor: pointer;
                    background: none;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 10px;
                    font-family: 'Inter', sans-serif;
                }
                .back-btn:hover {
                    color: #fff;
                    background: rgba(255,255,255,0.05);
                }
                .share-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 20px;
                    border-radius: 10px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: #94a3b8;
                    font-size: 14px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-family: 'Inter', sans-serif;
                }
                .share-btn:hover {
                    background: rgba(255,255,255,0.08);
                    color: #fff;
                    border-color: rgba(255,255,255,0.15);
                }
                .nav-post-card {
                    flex: 1;
                    padding: 24px;
                    border-radius: 16px;
                    background: rgba(10, 18, 38, 0.6);
                    border: 1px solid rgba(255,255,255,0.06);
                    transition: all 0.3s ease;
                    cursor: pointer;
                    text-decoration: none;
                    color: inherit;
                }
                .nav-post-card:hover {
                    border-color: rgba(59, 130, 246, 0.3);
                    transform: translateY(-2px);
                    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                }
                .related-card {
                    padding: 28px;
                    border-radius: 16px;
                    background: rgba(10, 18, 38, 0.5);
                    border: 1px solid rgba(255,255,255,0.06);
                    transition: all 0.35s ease;
                    text-decoration: none;
                    color: inherit;
                    display: block;
                }
                .related-card:hover {
                    transform: translateY(-4px);
                    border-color: rgba(255,255,255,0.1);
                    box-shadow: 0 15px 40px rgba(0,0,0,0.3);
                }
                @media (max-width: 768px) {
                    .post-nav-row { flex-direction: column !important; }
                    .post-meta-row { flex-direction: column; gap: 12px !important; }
                    .related-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>

            {/* Hero */}
            <section style={{
                position: 'relative',
                paddingTop: '140px',
                paddingBottom: '60px',
                overflow: 'hidden',
            }}>
                <div className="post-hero-bg" />
                <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <button className="back-btn" onClick={() => navigate('/')}>
                            <ArrowLeft size={16} /> Back to Blog
                        </button>

                        <div style={{ marginTop: '32px', marginBottom: '20px' }}>
                            <span style={{
                                padding: '7px 18px',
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
                        </div>

                        <h1 style={{
                            fontSize: 'clamp(28px, 5vw, 44px)',
                            fontWeight: 800,
                            color: '#fff',
                            lineHeight: 1.2,
                            letterSpacing: '-1.5px',
                            marginBottom: '28px',
                        }}>
                            {post.title}
                        </h1>

                        <div className="post-meta-row" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '24px',
                            flexWrap: 'wrap',
                            paddingBottom: '32px',
                            borderBottom: '1px solid rgba(255,255,255,0.06)',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User size={16} style={{ color: post.accentColor }} />
                                <span style={{ fontSize: '14px', color: '#94A3B8' }}>{post.author}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Calendar size={16} style={{ color: '#64748B' }} />
                                <span style={{ fontSize: '14px', color: '#94A3B8' }}>{formatDate(post.date)}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Clock size={16} style={{ color: '#64748B' }} />
                                <span style={{ fontSize: '14px', color: '#94A3B8' }}>{post.readTime}</span>
                            </div>
                            <div style={{ marginLeft: 'auto' }}>
                                <button className="share-btn" onClick={() => {
                                    if (navigator.share) {
                                        navigator.share({ title: post.title, url: window.location.href });
                                    } else {
                                        navigator.clipboard.writeText(window.location.href);
                                    }
                                }}>
                                    <Share2 size={15} /> Share
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Article Content */}
            <section style={{ paddingBottom: '80px' }}>
                <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
                    <motion.article
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p style={{
                            fontSize: '20px',
                            color: '#cbd5e1',
                            lineHeight: 1.8,
                            marginBottom: '40px',
                            fontWeight: 400,
                            borderLeft: `3px solid ${post.accentColor}`,
                            paddingLeft: '20px',
                        }}>
                            {post.excerpt}
                        </p>

                        <div>
                            {renderContent(post.content)}
                        </div>

                        <div style={{
                            marginTop: '60px',
                            paddingTop: '32px',
                            borderTop: '1px solid rgba(255,255,255,0.06)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            flexWrap: 'wrap',
                        }}>
                            <Tag size={16} style={{ color: '#64748B' }} />
                            {post.tags.map(tag => (
                                <span key={tag} style={{
                                    padding: '6px 14px',
                                    borderRadius: '8px',
                                    background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    color: '#94a3b8',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                }}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.article>

                    {/* Previous / Next Navigation */}
                    <div className="post-nav-row" style={{
                        display: 'flex',
                        gap: '20px',
                        marginTop: '60px',
                    }}>
                        {prevPost ? (
                            <Link to={`/${prevPost.slug}`} className="nav-post-card">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748B', fontSize: '13px', marginBottom: '10px' }}>
                                    <ChevronLeft size={14} /> Previous Article
                                </div>
                                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.4 }}>
                                    {prevPost.title}
                                </h4>
                            </Link>
                        ) : <div style={{ flex: 1 }} />}

                        {nextPost ? (
                            <Link to={`/${nextPost.slug}`} className="nav-post-card" style={{ textAlign: 'right' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748B', fontSize: '13px', marginBottom: '10px', justifyContent: 'flex-end' }}>
                                    Next Article <ChevronRight size={14} />
                                </div>
                                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.4 }}>
                                    {nextPost.title}
                                </h4>
                            </Link>
                        ) : <div style={{ flex: 1 }} />}
                    </div>

                    {/* Related Articles */}
                    {relatedPosts.length > 0 && (
                        <div style={{ marginTop: '80px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                                <div style={{
                                    width: '4px', height: '24px',
                                    background: post.categoryColor,
                                    borderRadius: '2px'
                                }} />
                                <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#fff' }}>Related Articles</h3>
                            </div>

                            <div className="related-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: '20px',
                            }}>
                                {relatedPosts.map(rp => (
                                    <Link key={rp.id} to={`/${rp.slug}`} className="related-card">
                                        <span style={{
                                            display: 'inline-block',
                                            padding: '4px 12px',
                                            borderRadius: '6px',
                                            background: rp.categoryColor,
                                            color: '#fff',
                                            fontSize: '11px',
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            marginBottom: '14px',
                                        }}>
                                            {rp.category}
                                        </span>
                                        <h4 style={{ fontSize: '17px', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.4, marginBottom: '10px' }}>
                                            {rp.title}
                                        </h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <span style={{ fontSize: '12px', color: '#64748B' }}>{formatDate(rp.date)}</span>
                                            <span style={{ fontSize: '12px', color: '#64748B' }}>{rp.readTime}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            marginTop: '80px',
                            padding: '48px 40px',
                            borderRadius: '24px',
                            background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(139,92,246,0.05) 100%)',
                            border: '1px solid rgba(59,130,246,0.15)',
                            textAlign: 'center',
                        }}
                    >
                        <h3 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '14px', letterSpacing: '-0.5px' }}>
                            Need Expert Help?
                        </h3>
                        <p style={{ color: '#94A3B8', fontSize: '16px', marginBottom: '28px', lineHeight: 1.7, maxWidth: '500px', margin: '0 auto 28px' }}>
                            Our team of specialists is ready to help you navigate the complexities of {post.category.toLowerCase()}.
                        </p>
                        <a
                            href="https://gaptechnologies.co/contact"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                            style={{
                                padding: '14px 32px',
                                fontSize: '15px',
                                background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                                borderRadius: '12px',
                            }}
                        >
                            Contact Us <ArrowRight size={16} />
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default BlogPost;
