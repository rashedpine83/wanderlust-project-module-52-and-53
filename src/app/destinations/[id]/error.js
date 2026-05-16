"use client";

import Link from "next/link";
import React, { useEffect } from "react";
import { FaArrowLeft, FaHome, FaRedoAlt } from "react-icons/fa";
import { MdErrorOutline } from "react-icons/md";

const ErrorPage = ({ error, reset }) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-red-950 flex items-center justify-center px-6">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-10 right-10 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 bg-red-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Glass Card */}
      <div className="relative z-10 w-full max-w-2xl">
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_80px_rgba(255,0,0,0.15)] text-center">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-red-500 blur-2xl opacity-30 animate-ping"></div>

              <div className="relative w-24 h-24 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-2xl">
                <MdErrorOutline className="text-6xl text-red-400" />
              </div>
            </div>
          </div>

          {/* Error Text */}
          <h1 className="text-7xl md:text-8xl font-black bg-gradient-to-r from-red-400 via-orange-400 to-yellow-300 bg-clip-text text-transparent tracking-tight">
            ERROR
          </h1>

          {/* Heading */}
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-white leading-tight">
            Something went wrong
          </h2>

          {/* Description */}
          <p className="mt-5 text-slate-300 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            An unexpected issue occurred while loading this page. You can try
            refreshing the page, go back, or return to the homepage.
          </p>

          {/* Error Message */}
          {error?.message && (
            <div className="mt-8 text-left bg-black/30 border border-red-500/20 rounded-2xl p-5 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-widest text-red-300 mb-2">
                Error Details
              </p>

              <p className="text-sm text-slate-300 break-words leading-relaxed">
                {error.message}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Retry */}
            <button
              onClick={() => reset()}
              className="group flex items-center gap-2 px-7 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-all duration-300 shadow-lg shadow-red-500/30 hover:scale-105"
            >
              <FaRedoAlt className="group-hover:rotate-180 transition-transform duration-500" />
              Try Again
            </button>

            {/* Home */}
            <Link
              href="/"
              className="flex items-center gap-2 px-7 py-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold transition-all duration-300 backdrop-blur-lg hover:scale-105"
            >
              <FaHome />
              Go Home
            </Link>

            {/* Back */}
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 px-7 py-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold transition-all duration-300 backdrop-blur-lg hover:scale-105"
            >
              <FaArrowLeft />
              Go Back
            </button>
          </div>

          {/* Footer */}
          <div className="mt-12">
            <p className="text-sm text-slate-500">
              Don’t worry — even the best apps hit a glitch sometimes ⚡
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;
