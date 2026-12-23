import React from 'react';
import { Atom, Gauge, Magnet, Radio, Zap, FileCheck2 } from 'lucide-react';
import type { Course } from '../types';
import { useApp } from '../context/AppContext';

const THEME_GRADIENTS: Record<Course['themeColor'], string> = {
  purple: 'from-[#4d007a] via-[#6a00a8] to-[#2e004f]',
  cyan: 'from-[#0d3b66] via-[#0b7285] to-[#13293d]',
  indigo: 'from-[#1f134d] via-[#4a1d96] to-[#180a33]',
  emerald: 'from-[#064e3b] via-[#0f766e] to-[#0a2f28]',
  coral: 'from-[#5c162e] via-[#9e1f47] to-[#2a0918]',
};

const ICON_MAP = {
  wave: Radio,
  zap: Zap,
  magnet: Magnet,
  atom: Atom,
  gauge: Gauge,
  exam: FileCheck2,
};

export const CourseThumbnail: React.FC<{ course: Course; className?: string }> = ({
  course,
  className = '',
}) => {
  const { lang } = useApp();
  const Icon = ICON_MAP[course.iconKey] ?? Atom;

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br ${THEME_GRADIENTS[course.themeColor]} ${className}`}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Glow */}
      <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-[#46d9f8]/35 blur-2xl" />

      {/* Teacher Portrait Cutout */}
      <img
        src="/images/teacher.jpg"
        alt="مستر مصطفى محمود"
        className="absolute bottom-0 end-2 h-[88%] w-[42%] object-cover object-top rounded-t-2xl shadow-lg border-t border-s border-e border-white/25 transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />

      {/* Left/Start info block */}
      <div className="relative z-10 flex h-full w-[58%] flex-col justify-between p-3 text-white">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
            <Icon className="h-3.5 w-3.5 text-[#46d9f8]" />
          </span>
          {course.badgeAr && (
            <span className="rounded-full bg-[#46d9f8] px-2 py-0.5 text-[10px] font-extrabold text-[#15072b]">
              {lang === 'ar' ? course.badgeAr : course.badgeEn}
            </span>
          )}
        </div>

        <div>
          <p className="text-[11px] font-bold text-[#46d9f8] drop-shadow-sm lp-mono text-start">
            {course.formula}
          </p>
          <p className="mt-0.5 text-sm font-extrabold leading-tight line-clamp-2 drop-shadow-sm">
            {lang === 'ar' ? course.subtitleAr : course.subtitleEn}
          </p>
        </div>
      </div>
    </div>
  );
};
