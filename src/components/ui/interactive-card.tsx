import React from "react";
import {useAnimatedBorderStyle} from "@/hooks/use-animated-border-style.ts";
import {cn} from "@/lib/utils.ts";

export default function InteractiveCard({ children, rounded, className, containerClassName }: { children: React.ReactNode, rounded: 'xl' | 'full', className?: string, containerClassName?: string }) {
    const { ref, borderStyle , beforeStyle } = useAnimatedBorderStyle();

    return (
        <div
            ref={ref}
            className={cn('inline-block relative p-px bg-white/10 before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100',
               rounded === 'xl' && 'rounded-xl before:rounded-xl',
               rounded === 'full' && 'rounded-full before:rounded-full',
               containerClassName
            )}
            style={beforeStyle}
        >
            <div className={cn("absolute inset-0 opacity-100 transition-opacity duration-500",
                rounded === 'xl' && 'rounded-xl',
                rounded === 'full' && 'rounded-full'
                )} style={borderStyle}></div>

            <div className={cn('relative bg-neutral-100  dark:bg-neutral-900',
                rounded === 'xl' && 'rounded-xl',
                rounded === 'full' && 'rounded-full',
                className
            )}>
                {children}
            </div>
        </div>
    );
}
