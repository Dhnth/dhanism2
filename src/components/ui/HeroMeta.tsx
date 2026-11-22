import { Reveal } from './Reveal';

export interface HeroMetaRow {
  label: string;
  value: string;
  /** Titik status kecil sebelum nilai. */
  dot?: boolean;
}

const ROW =
  'group flex items-baseline justify-between gap-5 border-b border-paper/10 py-2.5';
const LABEL =
  'label-mono-sm shrink-0 text-paper/50 transition-colors duration-200 group-hover:text-paper/85';
const VALUE =
  'flex items-center gap-2 text-right text-xs leading-snug text-paper/65 transition-colors duration-200 group-hover:text-paper';

function MetaContent({ row }: { row: HeroMetaRow }) {
  return (
    <>
      <span className={LABEL}>{row.label}</span>
      <span className={VALUE}>
        {row.dot && (
          <span
            className="h-1 w-1 shrink-0 bg-paper/50 transition-colors duration-200 group-hover:bg-paper"
            aria-hidden="true"
          />
        )}
        {row.value}
      </span>
    </>
  );
}

interface HeroMetaProps {
  rows: HeroMetaRow[];
  className?: string;
}

/**
 * Panel meta ringkas untuk hero — murni dekoratif.
 * Awalnya redup (tetap terbaca), lalu menyala saat pointer hover.
 */
export function HeroMeta({ rows, className = '' }: HeroMetaProps) {
  return (
    <Reveal stagger className={`border-t border-paper/15 ${className}`.trim()}>
      {rows.map((row) => (
        <div key={row.label} className={ROW}>
          <MetaContent row={row} />
        </div>
      ))}
    </Reveal>
  );
}
