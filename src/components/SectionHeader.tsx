import React from "react";

export const SectionHeader = ({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle: string;
}) => {
  return (
    <div className="space-y-2 border-b border-gray-200/80 pb-6">
      <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-gray-600 shadow-2xs">
        {badge}
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
};
