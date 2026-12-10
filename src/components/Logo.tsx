import type { JSX } from "react";

const logoStyle: string = "group flex size-12 shrink-0 items-center justify-center rounded-md border-2 border-white bg-yellow font-display text-xl font-bold text-black motion-safe:hover:animate-logo-glitch focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
const letterStyle: string = "transition-transform duration-300 group-hover:-skew-x-12 group-hover:[text-shadow:-2px_0_var(--color-cyan)]"

function Logo(): JSX.Element {
    return (
        <a href="#top" aria-label="Home" className={logoStyle}>
            <span className={letterStyle}>S</span>
        </a>
    );
}

export default Logo;
