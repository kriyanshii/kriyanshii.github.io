import type { ReactNode } from 'react';

export function PageHeader({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="hero-fade-in mb-16 pt-6">
      <h1 className="font-serif text-5xl tracking-tight text-gray-900 dark:text-white">{title}</h1>
      {intro && (
        <p className="mt-4 max-w-[60ch] text-[14px] leading-relaxed text-gray-600 dark:text-gray-400">
          {intro}
        </p>
      )}
      {children}
    </header>
  );
}
