import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaTicketAlt } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200/70 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between py-4 gap-4">

                {/* Logo */}
                <Link
                    to="/"
                    className="group flex items-center gap-3"
                >
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-700 text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition duration-300">
                        <FaTicketAlt className="text-lg" />
                    </div>

                    <div className="flex flex-col leading-none">
                        <span className="text-2xl font-extrabold tracking-tight text-gray-900">
                            EventBuzz
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                            Discover Amazing Events
                        </span>
                    </div>
                </Link>

                {/* Navigation */}
                <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-5">

                    <Link
                        to="/"
                        className="px-4 py-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium transition-all duration-300"
                    >
                        Events
                    </Link>

                    {user ? (
                        <>
                            <Link
                                to={user.role === "admin" ? "/admin" : "/dashboard"}
                                className="px-4 py-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium transition-all duration-300"
                            >
                                Dashboard
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="px-5 py-2.5 rounded-xl bg-gray-900 text-white font-semibold shadow-md hover:bg-black hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="px-4 py-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium transition-all duration-300"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="px-5 py-2.5 rounded-xl bg-gray-900 text-white font-semibold shadow-md hover:bg-black hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </div>
    </nav>
);
};

export default Navbar;
