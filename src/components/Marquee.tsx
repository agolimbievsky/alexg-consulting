"use client";

interface MarqueeProps {
  items: string[];
}

export default function Marquee({ items }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee">
        {doubled.map((s, i) => (
          <span key={i}>
            {s}
            {i < doubled.length - 1 && <span className="dot-sep" style={{ display: "inline-block", marginLeft: 64 }} />}
          </span>
        ))}
      </div>
    </div>
  );
}
