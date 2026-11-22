interface SectionLabelProps {
  index: string;
  label: string;
  tone?: 'ink' | 'paper';
  className?: string;
}

export function SectionLabel({ index, label, tone = 'ink', className = '' }: SectionLabelProps) {
  const color = tone === 'ink' ? 'text-ink/55' : 'text-paper/55';
  const line = tone === 'ink' ? 'bg-ink/20' : 'bg-paper/20';

  return (
    <div className={`flex items-center gap-4 ${color} ${className}`.trim()}>
      <span className="label-mono font-semibold">{index}</span>
      <span className={`h-px w-16 ${line}`} aria-hidden="true" />
      <span className="label-mono font-semibold">{label}</span>
    </div>
  );
}
