import {
  BookOpen,
  Brain,
  Check,
  Droplets,
  Dumbbell,
  Languages,
  Moon,
  PenLine,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import type { HabitIconName } from "@/data/demo";
import { cn } from "@/lib/utils";

const ICONS: Record<HabitIconName, LucideIcon> = {
  brain: Brain,
  book: BookOpen,
  dumbbell: Dumbbell,
  droplets: Droplets,
  languages: Languages,
  moon: Moon,
  pen: PenLine,
  sparkles: Sparkles,
};

export function HabitIcon({ name, className }: { name: HabitIconName; className?: string }) {
  const Icon = ICONS[name];
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground",
        className,
      )}
    >
      <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <header className="animate-fade-up flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-[0.22em] text-primary uppercase">{eyebrow}</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] text-foreground sm:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}

export function Panel({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <section
      className={cn(
        "animate-fade-up rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-foreground/15 sm:p-8",
        className,
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </section>
  );
}

export function PanelTitle({ title, hint }: { title: string; hint?: ReactNode }) {
  return (
    <div className="mb-8 flex items-baseline justify-between gap-4">
      <h2 className="text-sm font-medium tracking-wide text-foreground">{title}</h2>
      {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
    </div>
  );
}

export function Stat({
  label,
  value,
  suffix,
  icon: Icon,
  footer,
  delay = 0,
}: {
  label: string;
  value: ReactNode;
  suffix?: string;
  icon?: LucideIcon;
  footer?: ReactNode;
  delay?: number;
}) {
  return (
    <Panel delay={delay} className="flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          {label}
        </p>
        {Icon ? <Icon className="size-4 text-primary" strokeWidth={1.75} aria-hidden /> : null}
      </div>
      <p className="mt-6 flex items-baseline gap-2">
        <span className="font-display text-6xl leading-none text-foreground tabular-nums">
          {value}
        </span>
        {suffix ? <span className="text-sm text-muted-foreground">{suffix}</span> : null}
      </p>
      {footer ? <div className="mt-6 text-sm text-muted-foreground">{footer}</div> : null}
    </Panel>
  );
}

export function Bar({ value, className }: { value: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 132,
  children,
}: {
  value: number;
  size?: number;
  children?: ReactNode;
}) {
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value));
  const ringStyle: CSSProperties = {
    strokeDasharray: c,
    strokeDashoffset: c * (1 - pct),
    transition: "stroke-dashoffset 700ms cubic-bezier(0.2, 0.7, 0.2, 1)",
  };
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-muted" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          className="stroke-primary"
          style={ringStyle}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

export function CheckButton({
  checked,
  onToggle,
  label,
}: {
  checked: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 outline-hidden focus-visible:ring-3 focus-visible:ring-ring active:scale-90",
        checked
          ? "border-primary bg-primary text-primary-foreground shadow-glow"
          : "border-input text-transparent hover:border-primary/60 hover:text-primary/60",
      )}
    >
      <Check key={checked ? "on" : "off"} className={cn("size-4", checked && "animate-pop")} strokeWidth={2.5} aria-hidden />
    </button>
  );
}

const HEAT = ["bg-muted", "bg-primary/25", "bg-primary/45", "bg-primary/70", "bg-primary"] as const;

export function heatLevel(fraction: number) {
  if (fraction <= 0) return 0;
  if (fraction < 0.35) return 1;
  if (fraction < 0.6) return 2;
  if (fraction < 0.85) return 3;
  return 4;
}

export function HeatCell({ level, title, className }: { level: number; title?: string; className?: string }) {
  const tone = HEAT[Math.max(0, Math.min(4, level))] ?? HEAT[0];
  return (
    <span
      title={title}
      className={cn("block rounded-[5px] transition-transform duration-200 hover:scale-125", tone, className)}
    />
  );
}

export function HeatLegend() {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span>Menos</span>
      {HEAT.map((tone) => (
        <span key={tone} className={cn("size-3 rounded-[4px]", tone)} />
      ))}
      <span>Mais</span>
    </div>
  );
}
