import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Simplified auth using localStorage for persistence
    useEffect(() => {
        const savedUser = localStorage.getItem('reality_user');
        if (savedUser) {
            setCurrentUser(JSON.parse(savedUser));
        } else {
            // Default "Guest" user for better UX if not logged in
            const guestUser = { uid: 'guest_user', email: 'guest@realitycheck.ai', displayName: 'Explorer' };
            setCurrentUser(guestUser);
            localStorage.setItem('reality_user', JSON.stringify(guestUser));
        }
        setLoading(false);
    }, []);

    function signup(email, password) {
        const user = { uid: Math.random().toString(36).substr(2, 9), email, displayName: email.split('@')[0] };
        setCurrentUser(user);
        localStorage.setItem('reality_user', JSON.stringify(user));
        return Promise.resolve(user);
    }

    function login(email, password) {
        const user = { uid: 'user_' + Math.random().toString(36).substr(2, 5), email, displayName: email.split('@')[0] };
        setCurrentUser(user);
        localStorage.setItem('reality_user', JSON.stringify(user));
        return Promise.resolve(user);
    }

    function loginWithGoogle() {
        const user = { uid: 'google_' + Math.random().toString(36).substr(2, 5), email: 'google.user@gmail.com', displayName: 'Google User' };
        setCurrentUser(user);
        localStorage.setItem('reality_user', JSON.stringify(user));
        return Promise.resolve(user);
    }

    function logout() {
        setCurrentUser(null);
        localStorage.removeItem('reality_user');
        return Promise.resolve();
    }

    const value = {
        currentUser,
        login,
        signup,
        loginWithGoogle,
        logout,
        user: currentUser
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
