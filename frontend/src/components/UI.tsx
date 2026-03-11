import React from 'react';
import { cn } from '../types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-primary text-black hover:bg-primary/90 font-bold shadow-lg shadow-primary/20',
      secondary: 'bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20',
      outline: 'border border-border hover:bg-muted text-foreground',
      ghost: 'hover:bg-muted text-muted-foreground hover:text-foreground',
      danger: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
      link: 'text-primary hover:underline p-0 h-auto',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs rounded-md',
      md: 'px-4 py-2 text-sm rounded-lg',
      lg: 'px-6 py-3 text-base rounded-xl',
      icon: 'p-2 rounded-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        ) : null}
        {children}
      </button>
    );
  }
);

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all',
          className
        )}
        {...props}
      />
    );
  }
);

export const Badge = ({ children, className, variant = 'default', ...props }: { children: React.ReactNode, className?: string, variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'success' } & React.HTMLAttributes<HTMLSpanElement>) => {
  const variants = {
    default: 'bg-muted text-muted-foreground',
    primary: 'bg-primary/10 text-primary border border-primary/20',
    secondary: 'bg-secondary/10 text-secondary border border-secondary/20',
    outline: 'border border-border text-muted-foreground',
    success: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
  };
  return (
    <span 
      className={cn('px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider', variants[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
};

export const Card = ({ children, className, hover = false, ...props }: { children: React.ReactNode, className?: string, hover?: boolean } & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div 
      className={cn(
        'bg-card border border-border rounded-xl overflow-hidden transition-all duration-200',
        hover && 'hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const Avatar = ({ src, fallback, size = 'md', className, ...props }: { src?: string, fallback: string, size?: 'sm' | 'md' | 'lg' | 'xl', className?: string } & React.HTMLAttributes<HTMLDivElement>) => {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-32 h-32 text-2xl',
  };
  return (
    <div 
      className={cn('relative flex-shrink-0 rounded-full overflow-hidden bg-muted border border-border flex items-center justify-center font-bold text-muted-foreground', sizes[size], className)}
      {...props}
    >
      {src ? (
        <img src={src} alt={fallback} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      ) : (
        fallback.charAt(0).toUpperCase()
      )}
    </div>
  );
};

