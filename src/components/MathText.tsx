import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Merender teks soal/opsi agar pecahan biasa (a/b) dan pecahan campuran (n a/b)
 * tampil rapi sebagai pecahan bersusun yang mudah dibaca siswa SD.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const parts = text.split(/(\b\d+\s+\d+\/\d+\b|\b\d+\/\d+\b)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        const mixedMatch = part.match(/^(\d+)\s+(\d+)\/(\d+)$/);
        if (mixedMatch) {
          const [, whole, num, den] = mixedMatch;
          return (
            <span key={idx} className="inline-flex items-center gap-0.5 align-middle mx-0.5">
              <span className="font-semibold">{whole}</span>
              <span className="inline-flex flex-col items-center leading-none text-[0.78em] font-semibold">
                <span className="border-b border-current px-0.5 pb-[1px]">{num}</span>
                <span className="px-0.5 pt-[1px]">{den}</span>
              </span>
            </span>
          );
        }

        const fracMatch = part.match(/^(\d+)\/(\d+)$/);
        if (fracMatch) {
          const [, num, den] = fracMatch;
          return (
            <span
              key={idx}
              className="inline-flex flex-col items-center leading-none align-middle mx-0.5 text-[0.8em] font-semibold"
            >
              <span className="border-b border-current px-0.5 pb-[1px]">{num}</span>
              <span className="px-0.5 pt-[1px]">{den}</span>
            </span>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
