import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Layers, Phone } from 'lucide-react';

const NotFoundPage = () => {
    return (
        <main className="bg-gradient-to-b from-slate-50 via-white to-gray-50 min-h-screen pt-24 sm:pt-32 pb-24 px-4 sm:px-6 flex items-center justify-center text-gray-900">
            <div className="max-w-2xl w-full text-center bg-white rounded-3xl border border-gray-100 p-7 sm:p-10 md:p-14 shadow-xl">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
                    <Compass size={14} />
                    404 Error
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-cyan mb-4">
                    404
                </h1>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    Page Not Found
                </h2>
                <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
                    The page you are looking for does not exist or may have moved. Use the links below to explore FutureSoft India.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-600 to-accent-cyan text-white font-bold text-sm shadow-lg hover:shadow-cyan-500/25 transition-all"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>
                    <Link
                        to="/services"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-semibold text-sm hover:border-primary-600 hover:text-primary-600 transition-colors"
                    >
                        <Layers size={16} />
                        Our Services
                    </Link>
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-semibold text-sm hover:border-primary-600 hover:text-primary-600 transition-colors"
                    >
                        <Phone size={16} />
                        Contact Us
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default NotFoundPage;
