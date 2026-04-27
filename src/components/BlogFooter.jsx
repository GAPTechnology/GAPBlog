import { Linkedin, Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const BlogFooter = () => {
    return (
        <footer style={{ backgroundColor: '#020617', color: '#94a3b8', padding: '30px 0 20px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '24px',
                    marginBottom: '20px'
                }}>
                    {/* Contact Information */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '600px' }}>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px' }}>
                            <MapPin size={16} style={{ color: '#3b82f6', flexShrink: 0, marginTop: '2px' }} />
                            <span>4th Floor, 150 - Saras Marg, Anamnagar, Kathmandu, Nepal.<br />(Singha Durbar East Gate, Adjacent to Bigmart)</span>
                        </div>
                        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '14px' }}>
                                <Phone size={16} style={{ color: '#3b82f6', flexShrink: 0 }} />
                                <span>+977 1 4610002</span>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '14px' }}>
                                <Mail size={16} style={{ color: '#3b82f6', flexShrink: 0 }} />
                                <span>info@gaptechnologies.co</span>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <a href="https://www.linkedin.com/company/gap-technologies-pvt-ltd/" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', transition: 'color 0.3s' }} className="social-link"><Linkedin size={20} /></a>
                        <a href="https://www.facebook.com/profile.php?id=61555327865084" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', transition: 'color 0.3s' }} className="social-link"><Facebook size={20} /></a>
                        <a href="https://www.instagram.com/gap_technologies_nepal/" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', transition: 'color 0.3s' }} className="social-link"><Instagram size={20} /></a>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '15px', textAlign: 'center', fontSize: '12px' }}>
                    <p>© {new Date().getFullYear()} GAP Technologies Pvt. Ltd. All rights reserved.</p>
                </div>
            </div>
            <style>{`
                .social-link:hover { color: #3b82f6 !important; }
            `}</style>
        </footer>
    );
};

export default BlogFooter;
