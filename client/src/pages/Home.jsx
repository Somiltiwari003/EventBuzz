import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch, FaRegClock, FaTicketAlt, FaShieldAlt } from 'react-icons/fa';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchEvents();
        }, 400); // 400ms debounce
        return () => clearTimeout(timeoutId);
    }, [search]);

    const fetchEvents = async () => {
        try {
            const { data } = await api.get(`/events?search=${search}`);
            setEvents(data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
    <div className="min-h-screen flex flex-col">

        {/* ================= HERO ================= */}

        <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white shadow-2xl mb-20">

            {/* Background Image */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>

                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black"></div>

                <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/10 blur-[120px] rounded-full"></div>

                <div className="absolute bottom-0 right-0 w-80 h-80 bg-gray-500/20 blur-[100px] rounded-full"></div>
            </div>

            <div className="relative z-10 px-6 py-20 md:px-14 md:py-28 text-center flex flex-col items-center">

                <span className="mb-8 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl px-5 py-2 text-xs uppercase tracking-[0.25em] font-semibold">
                    Welcome to EventBuzz
                </span>

                <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight max-w-5xl">
                    Discover Your Next
                    <br />
                    <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
                        Unforgettable Event
                    </span>
                </h1>

                <p className="mt-8 max-w-3xl text-gray-300 text-lg md:text-xl leading-8">
                    Explore conferences, concerts, workshops and experiences
                    happening around you. Secure your seats in seconds with
                    EventBuzz.
                </p>

                {/* Search */}

                <div className="relative mt-12 w-full max-w-3xl">

                    <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

                    <input
                        type="text"
                        placeholder="Search events by title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-2xl border border-white/20 bg-white/95 py-5 pl-16 pr-6 text-lg text-gray-900 shadow-2xl backdrop-blur-xl outline-none transition duration-300 focus:border-gray-500 focus:ring-4 focus:ring-gray-300"
                    />

                </div>

            </div>

        </section>

        {/* ================= FEATURES ================= */}

        <section className="grid gap-8 md:grid-cols-3 mb-20">

            <div className="group rounded-3xl bg-white border border-gray-200 p-8 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

                <div className="mb-6 w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center text-2xl shadow-lg">
                    <FaRegClock />
                </div>

                <h3 className="text-2xl font-bold mb-3">
                    Fast Booking
                </h3>

                <p className="text-gray-500 leading-7">
                    Book your favourite events in just a few clicks with our
                    streamlined booking process.
                </p>

            </div>

            <div className="group rounded-3xl bg-white border border-gray-200 p-8 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

                <div className="mb-6 w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center text-2xl shadow-lg">
                    <FaTicketAlt />
                </div>

                <h3 className="text-2xl font-bold mb-3">
                    Instant Tickets
                </h3>

                <p className="text-gray-500 leading-7">
                    Access your bookings anytime from your dashboard without
                    waiting for manual downloads.
                </p>

            </div>

            <div className="group rounded-3xl bg-white border border-gray-200 p-8 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

                <div className="mb-6 w-16 h-16 rounded-2xl bg-gray-900 text-white flex items-center justify-center text-2xl shadow-lg">
                    <FaShieldAlt />
                </div>

                <h3 className="text-2xl font-bold mb-3">
                    Secure Platform
                </h3>

                <p className="text-gray-500 leading-7">
                    OTP verification and secure transactions ensure your
                    bookings stay completely protected.
                </p>

            </div>

        </section>

        {/* ================= HEADING ================= */}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">

            <div>

                <h2 className="text-4xl font-black text-gray-900">
                    Upcoming Events
                </h2>

                <p className="text-gray-500 mt-2">
                    Find the perfect event for your next experience.
                </p>

            </div>

            <div className="px-5 py-2 rounded-full bg-gray-100 text-gray-700 font-semibold">
                {events.length} Events
            </div>

        </div>

        {/* ================= EVENTS ================= */}

        {loading ? (

            <div className="py-24 text-center text-xl font-semibold text-gray-500">
                Loading events...
            </div>

        ) : events.length === 0 ? (

            <div className="py-24 text-center text-xl text-gray-500">
                No events found matching your search.
            </div>

        ) : (

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                {events.map((event) => (

                    <div
                        key={event._id}
                        className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm hover:-translate-y-2 hover:shadow-2xl transition duration-500 flex flex-col"
                    >

                        <div className="relative overflow-hidden h-56">

                            {event.image ? (

                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                                />

                            ) : (

                                <div className="w-full h-full flex items-center justify-center bg-gray-200 text-2xl font-bold">
                                    {event.category || "Event"}
                                </div>

                            )}

                            <div className="absolute left-5 top-5 rounded-full bg-white/90 backdrop-blur-lg px-4 py-2 text-xs font-bold uppercase shadow">

                                {event.category}

                            </div>

                            <div className="absolute right-5 top-5 rounded-full bg-gray-900 text-white px-4 py-2 text-sm font-bold shadow-xl">

                                {event.ticketPrice === 0
                                    ? "FREE"
                                    : `₹${event.ticketPrice}`}

                            </div>

                        </div>

                        <div className="flex flex-col flex-grow p-7">

                            <h2 className="text-2xl font-bold text-gray-900 mb-5">
                                {event.title}
                            </h2>

                            <div className="space-y-3 text-gray-600 text-sm">

                                <div className="flex items-center gap-3">

                                    <FaCalendarAlt />

                                    <span>
                                        {new Date(event.date).toLocaleDateString(
                                            undefined,
                                            {
                                                weekday: "long",
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            }
                                        )}
                                    </span>

                                </div>

                                <div className="flex items-center gap-3">

                                    <FaMapMarkerAlt />

                                    <span>{event.location}</span>

                                </div>

                            </div>

                            <div className="mt-auto pt-7">

                                <div className="h-2 rounded-full bg-gray-200 overflow-hidden">

                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-gray-900 to-gray-600"
                                        style={{
                                            width: `${(event.availableSeats /
                                                event.totalSeats) *
                                                100}%`,
                                        }}
                                    />

                                </div>

                                <p className="mt-3 text-sm text-gray-500">

                                    {event.availableSeats} of {event.totalSeats} seats remaining

                                </p>

                                <Link
                                    to={`/events/${event._id}`}
                                    className="mt-6 block rounded-2xl bg-gray-900 py-4 text-center font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-xl"
                                >
                                    View Details
                                </Link>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        )}

        {/* ================= FOOTER ================= */}

        <footer className="mt-24 border-t border-gray-200 py-12">

            <div className="text-center">

                <div className="flex items-center justify-center gap-3 mb-5">

                    <div className="w-12 h-12 rounded-2xl bg-gray-900 text-white flex items-center justify-center">

                        <FaTicketAlt />

                    </div>

                    <span className="text-2xl font-black text-gray-900">
                        EventBuzz
                    </span>

                </div>

                <p className="max-w-xl mx-auto text-gray-500 leading-7">

                    Discover, book and enjoy unforgettable events with a modern,
                    secure and seamless event booking experience.

                </p>

                <div className="mt-8 text-sm text-gray-400">

                    © {new Date().getFullYear()} EventBuzz. All Rights Reserved.

                </div>

            </div>

        </footer>

    </div>
);
};

export default Home;
