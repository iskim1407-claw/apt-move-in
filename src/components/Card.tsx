'use client';

interface Props {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export default function Card({ children, className = '', title }: Props) {
  return (
    <div className={`bg-[#1a1a1a] rounded-xl p-5 ${className}`}>
      {title && (
        <h3 className="text-base font-semibold mb-4 text-white">{title}</h3>
      )}
      {children}
    </div>
  );
}
