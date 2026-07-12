import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import { AuthContext } from '../context/AuthContext';
import { FaCalendarAlt, FaMapMarkerAlt, FaChair, FaMoneyBillWave } from 'react-icons/fa';

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await api.get(`/events/${id}`);
                setEvent(data);
            } catch (err) {
                setError('Failed to load event details.');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleBooking = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setBookingLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            if (!showOTP) {
                await api.post('/bookings/send-otp');
                setShowOTP(true);
                setSuccessMsg('OTP sent to your email. Please verify to confirm booking.');
            } else {
                await api.post('/bookings', { eventId: event._id, otp });
                setSuccessMsg('Booking requested! Awaiting admin confirmation.');
                setShowOTP(false);
                // Update local seats count dynamically after booking
                setEvent({ ...event, availableSeats: event.availableSeats - 1 });
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Booking failed');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) return <div className="text-center py-20 text-xl font-semibold">Loading...</div>;
    if (error && !event) return <div className="text-center py-20 text-xl text-red-500">{error || 'Event not found'}</div>;

    const isSoldOut = event.availableSeats <= 0;

    return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="overflow-hidden rounded-[32px] bg-white border border-gray-200 shadow-xl">

            {/* Hero Image */}

            <div className="relative h-[280px] md:h-[420px] overflow-hidden">

                {event.image ? (
                    <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition duration-700 hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
                        <span className="text-white/70 text-5xl font-black uppercase tracking-[0.3em]">
                            {event.category}
                        </span>
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                <div className="absolute bottom-8 left-8">

                    <div className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-xl border border-white/20 px-5 py-2 text-white text-xs font-semibold uppercase tracking-[0.2em] mb-5">
                        {event.category}
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black text-white max-w-4xl leading-tight">
                        {event.title}
                    </h1>

                </div>

            </div>

            {/* Content */}

            <div className="grid lg:grid-cols-[1.5fr_430px] gap-10 p-8 md:p-12">

                {/* LEFT */}

                <div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        About this Event
                    </h2>

                    <p className="text-gray-600 leading-8 text-lg">
                        {event.description}
                    </p>

                </div>

                {/* RIGHT */}

                <div className="lg:sticky lg:top-24 h-fit rounded-3xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 p-8 shadow-xl">

                    <h3 className="text-2xl font-black text-gray-900 mb-8">
                        Booking Details
                    </h3>

                    <div className="space-y-5">

                        {/* Price */}

                        <div className="flex items-center gap-4 rounded-2xl bg-white border border-gray-100 p-4 shadow-sm">

                            <div className="h-14 w-14 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center text-xl">
                                <FaMoneyBillWave />
                            </div>

                            <div>

                                <p className="text-xs uppercase tracking-[0.18em] text-gray-400 font-semibold">
                                    Ticket Price
                                </p>

                                <p className="text-xl font-bold text-gray-900">
                                    {event.ticketPrice === 0 ? (
                                        <span className="text-green-600">
                                            FREE
                                        </span>
                                    ) : (
                                        `₹${event.ticketPrice}`
                                    )}
                                </p>

                            </div>

                        </div>

                        {/* Seats */}

                        <div className="flex items-center gap-4 rounded-2xl bg-white border border-gray-100 p-4 shadow-sm">

                            <div className="h-14 w-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center text-xl">
                                <FaChair />
                            </div>

                            <div className="w-full">

                                <p className="text-xs uppercase tracking-[0.18em] text-gray-400 font-semibold">
                                    Availability
                                </p>

                                <p className="text-xl font-bold">

                                    <span className={event.availableSeats < 10 ? "text-orange-500" : "text-gray-900"}>
                                        {event.availableSeats}
                                    </span>

                                    <span className="text-gray-400">
                                        {" "}
                                        / {event.totalSeats}
                                    </span>

                                </p>

                            </div>

                        </div>

                        {/* Date */}

                        <div className="flex items-center gap-4 rounded-2xl bg-white border border-gray-100 p-4 shadow-sm">

                            <div className="h-14 w-14 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
                                <FaCalendarAlt />
                            </div>

                            <div>

                                <p className="text-xs uppercase tracking-[0.18em] text-gray-400 font-semibold">
                                    Event Date
                                </p>

                                <p className="font-bold text-gray-900">
                                    {new Date(event.date).toLocaleDateString()}
                                </p>

                            </div>

                        </div>

                        {/* Location */}

                        <div className="flex items-center gap-4 rounded-2xl bg-white border border-gray-100 p-4 shadow-sm">

                            <div className="h-14 w-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center text-xl">
                                <FaMapMarkerAlt />
                            </div>

                            <div>

                                <p className="text-xs uppercase tracking-[0.18em] text-gray-400 font-semibold">
                                    Location
                                </p>

                                <p className="font-bold text-gray-900">
                                    {event.location}
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* OTP */}

                    {showOTP && (

                        <div className="mt-8">

                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                Enter OTP
                            </label>

                            <input
                                type="text"
                                required
                                placeholder="6-digit verification code"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength="6"
                                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-center text-xl tracking-[0.4em] font-bold outline-none transition focus:border-gray-900 focus:ring-4 focus:ring-gray-200"
                            />

                        </div>

                    )}

                    {/* Button */}

                    <button
                        onClick={handleBooking}
                        disabled={
                            isSoldOut ||
                            bookingLoading ||
                            (showOTP && !otp)
                        }
                        className={`mt-8 w-full rounded-2xl py-4 text-lg font-bold shadow-lg transition-all duration-300

                        ${
                            isSoldOut || (successMsg && !showOTP)

                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"

                                : "bg-gray-900 text-white hover:bg-black hover:-translate-y-1 hover:shadow-2xl"
                        }`}
                    >

                        {bookingLoading
                            ? "Processing..."
                            : showOTP
                            ? "Verify OTP & Confirm"
                            : successMsg && !showOTP
                            ? "Request Sent"
                            : isSoldOut
                            ? "Sold Out"
                            : "Confirm Registration"}

                    </button>

                    {/* Messages */}

                    {error && (

                        <div className="mt-5 rounded-2xl bg-red-50 border border-red-200 p-4 text-center text-red-600 font-medium">
                            {error}
                        </div>

                    )}

                    {successMsg && (

                        <div className="mt-5 rounded-2xl bg-green-50 border border-green-200 p-4 text-center text-green-700 font-medium">
                            {successMsg}
                        </div>

                    )}

                </div>

            </div>

        </div>

    </div>
);
};

export default EventDetail;
