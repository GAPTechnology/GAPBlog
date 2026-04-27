import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import localBlogPosts from '../data/blogPosts';

/**
 * Custom hook to fetch blog posts from Firestore with local fallback.
 * Posts are synced in real-time: when admin updates them, blog updates instantly.
 */
const useBlogPosts = () => {
    const [posts, setPosts] = useState(localBlogPosts);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const docRef = doc(db, 'siteContent', 'blogPosts');

        const unsubscribe = onSnapshot(docRef, (docSnap) => {
            if (docSnap.exists()) {
                const firestorePosts = docSnap.data().posts;
                if (firestorePosts && firestorePosts.length > 0) {
                    setPosts(firestorePosts);
                } else {
                    // Firestore has empty posts, use local fallback
                    setPosts(localBlogPosts);
                }
            } else {
                // No Firestore data yet, use local fallback
                setPosts(localBlogPosts);
            }
            setLoading(false);
        }, (error) => {
            console.error('Error fetching blog posts from Firestore:', error);
            // On error, fall back to local data
            setPosts(localBlogPosts);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return { posts, loading };
};

export default useBlogPosts;
