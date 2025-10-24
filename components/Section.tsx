
import React from 'react';
import type { SectionProps } from '../types';

export const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="mb-16 scroll-mt-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-indigo-400 border-b-2 border-indigo-500/30 pb-3">
        {title}
      </h2>
      <div className="space-y-8">
        {children}
      </div>
    </section>
  );
};

export const SubSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => {
    return (
        <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">{title}</h3>
            <div className="prose prose-invert max-w-none text-gray-300">
                {children}
            </div>
        </div>
    );
}
