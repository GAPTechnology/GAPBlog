import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import BlogNavbar from './components/BlogNavbar';
import BlogFooter from './components/BlogFooter';
import NeuralBackground from './components/NeuralBackground';

// Pages
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

// Scroll to top on route change
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

function App() {
    return (
        <Router>
            <ScrollToTop />
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <NeuralBackground />
                <BlogNavbar />
                <main style={{ flexGrow: 1 }}>
                    <Routes>
                        <Route path="/" element={<Blog />} />
                        <Route path="/:slug" element={<BlogPost />} />
                    </Routes>
                </main>
                <BlogFooter />
            </div>
        </Router>
    );
}

export default App;
