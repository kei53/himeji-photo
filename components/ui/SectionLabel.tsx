interface SectionLabelProps {
  text: string;
  color?: string;
  lineColor?: string;
  className?: string;
}

export default function SectionLabel({
  text,
  color = "text-red",
  lineColor = "bg-red",
  className = "",
}: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 mb-5 ${className}`}>
      <div className={`w-7 h-px ${lineColor}`} />
      <span className={`text-[0.68rem] tracking-[0.22em] uppercase font-medium ${color}`}>
        {text}
      </span>
    </div>
  );
}
