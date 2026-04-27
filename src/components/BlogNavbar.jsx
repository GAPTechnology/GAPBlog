import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ExternalLink } from 'lucide-react';

const BlogNavbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getNavbarStyle = () => {
        if (scrolled) {
            return {
                backgroundColor: 'rgba(10, 18, 38, 0.9)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                padding: '12px 0',
            };
        }
        return {
            backgroundColor: 'transparent',
            backdropFilter: 'none',
            borderBottom: 'none',
            padding: '24px 0',
        };
    };

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 100,
            transition: 'all 0.3s ease',
            ...getNavbarStyle()
        }}>
            <div className="container flex items-center justify-between" style={{ position: 'relative' }}>

                {/* Logo + Blog Badge */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img
                        src="/gap-logo-light-text.png"
                        alt="GAP Technologies Blog"
                        style={{
                            height: '50px',
                            width: 'auto',
                            transition: 'all 0.3s ease'
                        }}
                    />
                    <span style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#3B82F6',
                        padding: '4px 12px',
                        borderRadius: '100px',
                        background: 'rgba(59, 130, 246, 0.1)',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                    }}>
                        Blog
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '32px',
                }} className="desktop-nav">
                    <NavLink
                        to="/"
                        end
                        style={({ isActive }) => ({
                            fontSize: '15px',
                            fontWeight: 500,
                            color: '#ffffff',
                            opacity: isActive ? 1 : 0.8,
                            transition: 'all 0.2s ease',
                        })}
                    >
                        All Articles
                    </NavLink>

                    <a
                        href="https://gaptechnologies.co"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="main-site-btn"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '13px',
                            fontWeight: 600,
                            color: '#93c5fd',
                            padding: '8px 18px',
                            borderRadius: '100px',
                            border: '1px solid rgba(59, 130, 246, 0.3)',
                            background: 'rgba(59, 130, 246, 0.08)',
                            transition: 'all 0.3s ease',
                            whiteSpace: 'nowrap',
                            textDecoration: 'none',
                        }}
                    >
                        Main Website <ArrowUpRight size={14} />
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ color: '#ffffff', border: 'none', background: 'none' }}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    top: '70px',
                    left: 0,
                    width: '100%',
                    height: '100vh',
                    backgroundColor: '#0A1226',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px',
                    zIndex: 99
                }}>
                    <NavLink
                        to="/"
                        end
                        onClick={() => setIsOpen(false)}
                        style={{
                            fontSize: '20px',
                            fontWeight: 500,
                            color: '#fff',
                        }}
                    >
                        All Articles
                    </NavLink>

                    <a
                        href="https://gaptechnologies.co"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsOpen(false)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '18px',
                            fontWeight: 600,
                            color: '#3b82f6',
                            padding: '14px 24px',
                            borderRadius: '12px',
                            background: 'rgba(59, 130, 246, 0.08)',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                            textDecoration: 'none',
                            marginTop: '8px',
                        }}
                    >
                        Visit Main Website <ArrowUpRight size={18} />
                    </a>
                </div>
            )}

            <style>{`
                .mobile-toggle { display: none !important; }
                .main-site-btn:hover {
                    background: rgba(59, 130, 246, 0.18) !important;
                    border-color: rgba(59, 130, 246, 0.5) !important;
                    color: #60a5fa !important;
                    transform: translateY(-1px);
                    box-shadow: 0 4px 16px rgba(59, 130, 246, 0.15);
                }
                @media (max-width: 768px) {
                    .desktop-nav { display: none !important; }
                    .mobile-toggle { display: block !important; }
                }
            `}</style>
        </nav>
    );
};

export default BlogNavbar;
