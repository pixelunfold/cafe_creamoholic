import React from 'react';

export default function Logo({ className = '', size = 'md', showSubtitle = true, light = false, row = false }) {
    // Dimensions and text sizing depending on size variant
    let iconSizeClass = 'h-10 w-16';
    let titleClass = 'text-lg font-bold tracking-[0.2em] font-serif';
    let subtitleClass = 'text-[9px] tracking-wide font-serif italic opacity-85';

    if (size === 'sm') {
        iconSizeClass = 'h-8 w-12';
        titleClass = 'text-sm font-bold tracking-[0.15em] font-serif';
        showSubtitle = false; // Hide subtitle on small layouts
    } else if (size === 'lg') {
        iconSizeClass = 'h-16 w-24';
        titleClass = 'text-2xl font-bold tracking-[0.25em] font-serif';
        subtitleClass = 'text-[11px] tracking-wider font-serif italic mt-1 opacity-85';
    } else if (size === 'xl') {
        iconSizeClass = 'h-24 w-36';
        titleClass = 'text-4xl font-bold tracking-[0.3em] font-serif mt-2';
        subtitleClass = 'text-[14px] tracking-widest font-serif italic mt-2 opacity-90';
    }

    const strokeColor = light ? '#FFFDF9' : '#473428';
    const textColor = light ? 'text-milk' : 'text-primary';

    return (
        <div className={`flex ${row ? 'flex-row items-center text-left' : 'flex-col items-center justify-center text-center'} select-none ${textColor} ${className}`}>
            <div className={row ? "flex flex-col" : "mt-2"}>
                <h1 className={`${titleClass} transition-colors duration-300 font-serif shrink-0`}>
                    CAFE CREAMOHOLIC
                </h1>

                {/* Brand slogan */}
                {showSubtitle && (
                    <p className={`${subtitleClass} transition-opacity duration-300 select-none font-serif mt-1`}>
                        Loaded Shakes, Curries & 24/7 Dining
                    </p>
                )}
            </div>
        </div>
    );
}
