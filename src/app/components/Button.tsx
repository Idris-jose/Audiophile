'use client';
import Link from 'next/link';

export default function CustomButton({
  text,
  backgroundcolor,
  hovercolor,
  onClick,
  border,
  link
}: {
  text: string;
  backgroundcolor?: string;
  hovercolor: string;
  onClick?: () => void;
  border?: string;
  link?: string;
}) {
  if (link) {
    return (
      <Link href={link || "#"}>
        <button
          style={{
            backgroundColor: backgroundcolor ?? 'transparent',
            border: border ? `1px solid ${border}` : 'none',
          }}
          className="transition-colors text-[13px] tracking-wider uppercase font-semibold px-8 py-4 w-fit mx-auto lg:mx-0"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = hovercolor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = backgroundcolor ?? 'transparent';
          }}
        >
          {text}
        </button>
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: backgroundcolor ?? 'transparent',
        border: border ? `1px solid ${border}` : 'none',
      }}
      className="transition-colors text-[13px] tracking-wider uppercase font-semibold px-8 py-4 w-fit mx-auto lg:mx-0"
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = hovercolor;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = backgroundcolor ?? 'transparent';
      }}
    >
      {text}
    </button>
  );
}
