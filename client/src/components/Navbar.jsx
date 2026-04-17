import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Box, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const { token, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.2rem', color: 'white' }}>
                <Box size={28} color="#646cff" />
                <span>3DVision</span>
            </Link>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                {token ? (
                    <>
                        <li><Link to="/dashboard">Workspace</Link></li>
                        <li>
                            <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'transparent', border: '1px solid var(--glass-border)' }}>
                                <LogOut size={18} />
                                Logout
                            </button>
                        </li>
                    </>
                ) : (
                    <>
                        <li><Link to="/login">Login</Link></li>
                        <li>
                            <Link to="/register">
                                <button>Get Started</button>
                            </Link>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
