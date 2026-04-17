import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const AUTH_URL = `${API_URL}/api/auth`;

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            // In a real app, we'd verify the token with the backend here
            // For now, we'll just assume token exists means logged in
            setUser({ id: 'current', token });
        }
        setLoading(false);
    }, [token]);

    const register = async (username, password) => {
        try {
            const res = await axios.post(`${AUTH_URL}/register`, { username, password });
            const { token } = res.data;
            localStorage.setItem('token', token);
            setToken(token);
            setUser({ id: 'new', token });
            return { success: true };
        } catch (err) {
            return { success: false, message: err.response?.data?.message || 'Registration failed' };
        }
    };

    const login = async (username, password) => {
        try {
            const res = await axios.post(`${AUTH_URL}/login`, { username, password });
            const { token } = res.data;
            localStorage.setItem('token', token);
            setToken(token);
            setUser({ id: 'current', token });
            return { success: true };
        } catch (err) {
            return { success: false, message: err.response?.data?.message || 'Login failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, register, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
