import type { ReactNode } from 'react';

export function SectionHeading({
  title,
  intro,
  action,
}: {
  title: string;
  intro?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-serif text-[28px] leading-tight text-gray-900 dark:text-gray-100">{title}</h2>
        {action}
      </div>
      {intro && (
        <p className="mt-2 max-w-[60ch] text-[14px] leading-relaxed text-gray-600 dark:text-gray-400">
          {intro}
        </p>
      )}
    </div>
  );
}
