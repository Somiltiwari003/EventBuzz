import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, verifyOTP } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (!showOTP) {
                const data = await login(email, password);
                if (data.role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            } else {
                const data = await verifyOTP(email, otp);
                if (data.role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            }
        } catch (err) {
            if (err.needsVerification) {
                setShowOTP(true);
                setError('Account not verified. A new OTP has been sent to your email.');
            } else {
                setError(err.message || err);
            }
        } finally {
            setLoading(false);
        }
    };

   return (
    <div className="min-h-[calc(100vh-90px)] flex items-center justify-center px-4 py-12">

        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-gray-200 blur-3xl opacity-40"></div>
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-gray-300 blur-3xl opacity-30"></div>
        </div>

        <div className="w-full max-w-md">

            <div className="rounded-[30px] border border-gray-200 bg-white shadow-2xl overflow-hidden">

                {/* Header */}

                <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black px-8 py-10 text-center">

                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 mb-6">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5.121 17.804A9 9 0 1118.879 6.196M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                        </svg>

                    </div>

                    <h2 className="text-3xl font-black text-white">
                        Welcome Back
                    </h2>

                    <p className="mt-3 text-gray-300">
                        Sign in to continue to your EventBuzz account.
                    </p>

                </div>

                {/* Body */}

                <div className="p-8">

                    {error && (

                        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm font-medium text-red-600">
                            {error}
                        </div>

                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        {!showOTP ? (

                            <>

                                {/* Email */}

                                <div>

                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-5 py-4 outline-none transition duration-300 focus:border-gray-900 focus:bg-white focus:ring-4 focus:ring-gray-200"
                                    />

                                </div>

                                {/* Password */}

                                <div>

                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-5 py-4 outline-none transition duration-300 focus:border-gray-900 focus:bg-white focus:ring-4 focus:ring-gray-200"
                                    />

                                </div>

                            </>

                        ) : (

                            <div>

                                <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 p-4 text-center text-sm text-green-700">

                                    A verification code has been sent to your email.

                                </div>

                                <label className="mb-2 block text-sm font-semibold text-gray-700">

                                    Verification Code (OTP)

                                </label>

                                <input
                                    type="text"
                                    required
                                    placeholder="6-digit code"
                                    value={otp}
                                    onChange={(e) =>
                                        setOtp(e.target.value)
                                    }
                                    maxLength="6"
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-5 py-4 text-center text-xl tracking-[0.4em] font-bold outline-none transition duration-300 focus:border-gray-900 focus:bg-white focus:ring-4 focus:ring-gray-200"
                                />

                            </div>

                        )}

                        {/* Button */}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-2xl bg-gray-900 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-2xl active:translate-y-0 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none"
                        >

                            {loading
                                ? "Processing..."
                                : showOTP
                                ? "Verify OTP & Log In"
                                : "Sign In"}

                        </button>

                    </form>

                    {!showOTP && (

                        <p className="mt-8 text-center text-gray-500">

                            Don't have an account?

                            <Link
                                to="/register"
                                className="ml-2 font-bold text-gray-900 transition hover:text-black hover:underline"
                            >
                                Sign Up
                            </Link>

                        </p>

                    )}

                </div>

            </div>

        </div>

    </div>
);
};

export default Login;
