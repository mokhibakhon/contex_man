import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ href, children, variant = 'primary', className, ...props }: ButtonProps) {
  const classes = cn('btn', variant === 'primary' && 'btn-primary', variant === 'secondary' && 'btn-secondary', variant === 'ghost' && 'btn-ghost', className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
