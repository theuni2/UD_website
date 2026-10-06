import React from 'react';

export default function SectionHeading({
  badge,
  title,
  subtitle,
  centered = true,
  className = '',
}) {
  return (
    <div className={`max-w-3xl mb-12 ${centered ? 'mx-auto text-center' : ''} ${className}`}>
      {badge && (
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
          {badge}
        </span>
      )}
      {title && (
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-gray-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
