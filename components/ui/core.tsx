import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div 
      className={cn(
        "bg-surface border border-border rounded-lg p-5 hover:bg-surface-container-low transition-colors duration-200", 
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
}

export function Badge({ children, variant = "default", className }: { 
  children: React.ReactNode, 
  variant?: "default" | "success" | "warning" | "error" | "outline",
  className?: string
}) {
  const variants = {
    default: "bg-surface-container-highest text-on-surface",
    success: "bg-accent-green/10 text-accent-green border-accent-green/20",
    warning: "bg-accent-yellow/10 text-accent-yellow border-accent-yellow/20",
    error: "bg-accent-red/10 text-accent-red border-accent-red/20",
    outline: "border border-border text-on-surface-variant"
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded font-mono-label text-[10px] uppercase tracking-wider border border-transparent",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}

export function Button({ children, variant = "primary", className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost"
}) {
  const variants = {
    primary: "bg-primary text-background hover:bg-primary/90",
    secondary: "bg-secondary-container text-primary hover:bg-secondary-container/80",
    outline: "border border-border text-primary hover:bg-surface-container",
    ghost: "text-on-surface-variant hover:text-primary hover:bg-surface-container"
  };

  return (
    <button 
      className={cn(
        "px-4 py-2 rounded font-mono-label transition-all active:scale-95 disabled:opacity-50", 
        variants[variant], 
        className
      )} 
      {...props}
    >
      {children}
    </button>
  );
}
