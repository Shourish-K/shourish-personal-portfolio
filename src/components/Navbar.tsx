import type { JSX } from "react";
import Logo from "./Logo";

// Type variables
type NavItem = {
    label: string;
    href: string;
};

// Style variables
const navStyle: string = "flex justify-between gap-8 sticky top-0 border-b-5 border-b-yellow bg-nav px-8 py-6"
const resumeDownloadStyle: string = "px-6 py-2 rounded-sm border-2 border-fg font-semibold text-fg shadow-[4px_4px_0_var(--color-yellow)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:border-bg hover:border-t-fg hover:border-l-fg hover:bg-yellow hover:text-bg hover:shadow-[3px_3px_0_var(--color-cyan)] active:translate-x-[5px] active:translate-y-[5px] active:shadow-none"
const navLinkStyle: string = "relative py-1 text-fg transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-yellow after:transition-transform after:duration-300 hover:text-yellow hover:after:scale-x-100 focus-visible:after:scale-x-100"

// Data variables
const navItems: NavItem[] = [
    { label: "About", href: "#about" },
    { label: "Toolbox", href: "#toolbox" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
];

function NavListItems(): JSX.Element {
    return (<>
        <ul className="flex gap-7">
            {navItems.map((navItem: NavItem): JSX.Element =>
                <li key={navItem.href}>
                    <a href={navItem.href} className={navLinkStyle}>{navItem.label}</a>
                </li>)}
        </ul>
    </>)
}

function Navbar(): JSX.Element {
    return (
        <>
            <nav className={navStyle}>
                <Logo />
                <div className="flex items-center gap-7">
                    <NavListItems />
                    <a href="/resume.pdf" className={resumeDownloadStyle}>
                        Résumé PDF <span>↓</span>
                    </a>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
