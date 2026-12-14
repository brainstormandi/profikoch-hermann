import React from 'react';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    fullWidth?: boolean;
    href?: string;
    target?: string;
    rel?: string;
}

export const Button: React.FC<ButtonProps> = ({
    className,
    variant = 'primary',
    fullWidth = false,
    href,
    target,
    rel,
    children,
    ...props
}) => {
    const baseStyles =
        'inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

    const variants = {
        primary: 'bg-primary-red text-background-cream hover:bg-secondary-red',
        secondary:
            'border border-background-cream/80 text-background-cream hover:bg-background-cream hover:text-primary-dark',
        ghost: 'text-primary hover:text-primary-red hover:bg-primary/5',
    };

    const finalClassName = twMerge(baseStyles, variants[variant], fullWidth && 'w-full', className);

    if (href) {
        return (
            <a
                href={href}
                target={target}
                rel={rel}
                aria-label={props['aria-label']}
                title={props.title}
                onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
                className={finalClassName}
            >
                {children}
            </a>
        );
    }

    return (
        <button className={finalClassName} {...props}>
            {children}
        </button>
    );
};
