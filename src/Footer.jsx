import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-gray-300 text-center py-4 mt-8 border-t border-purple-800/40 shadow-inner">
      <p className="text-sm tracking-wide font-medium">
        &copy; {new Date().getFullYear()} mynewsapp.com. All rights reserved.
      </p>
    </footer>
  );
}