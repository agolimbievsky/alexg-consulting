"use client";

import { useRef, useState, useEffect } from "react";

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return val;
}

interface CountStatProps {
  num: number;
  plus: boolean;
  label: string;
  prefix?: string;
  suffix?: string;
}

export default function CountStat({ num, plus, label, prefix, suffix }: CountStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      }),
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const val = useCountUp(num, visible);

  return (
    <div ref={ref}>
      <div className="stat-num">
        {prefix}{val}{suffix}{plus && <span className="plus">+</span>}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
