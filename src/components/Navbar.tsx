import { useState, type JSX } from "react";
import Logo from "./Logo";

// Type variables
type NavItem = {
    label: string;
    href: string;
};

type HamburgerProps = {
    isOpen: boolean;
    onToggle: () => void;
}

type HamburgerMenuProps = {
    isOpen: boolean;
    onClose: () => void;
};

// Style variables
const navStyle: string = "sticky top-0 z-50 border-b-5 border-b-yellow bg-nav px-8 py-6"
const navRowStyle: string = "flex items-center justify-between gap-8"
const resumeDownloadStyle: string = "px-6 py-2 rounded-sm border-2 border-fg font-semibold text-fg shadow-[4px_4px_0_var(--color-yellow)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:border-bg hover:border-t-fg hover:border-l-fg hover:bg-yellow hover:text-bg hover:shadow-[3px_3px_0_var(--color-cyan)] active:translate-x-[5px] active:translate-y-[5px] active:shadow-none"
const navLinkStyle: string = "relative py-1 text-fg transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-yellow after:transition-transform after:duration-300 hover:text-yellow hover:after:scale-x-100 focus-visible:after:scale-x-100"
const hamburgerListStyle: string = "fixed top-0 right-0 z-50 flex h-dvh w-72 max-w-[80vw] flex-col gap-8 border-l-2 border-l-yellow bg-nav px-8 pt-28 pb-8 transition-transform duration-300 "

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

function HamburgerListItems({ onClose }: { onClose: () => void }): JSX.Element {
    return (<>
        <ul className="flex flex-col gap-5 text-lg">
            {navItems.map((navItem: NavItem): JSX.Element =>
                <li key={navItem.href}>
                    <a href={navItem.href} className={navLinkStyle} onClick={onClose}>{navItem.label}</a>
                </li>)}
        </ul>
    </>)
}

function Hamburger({ isOpen, onToggle }: HamburgerProps): JSX.Element {

    return (<>
        <button
            type="button"
            onClick={onToggle}
            className="group relative flex size-11 flex-col items-end justify-center gap-1.5 rounded-sm border-2 border-fg px-2"
        >
            {/* Hamburger Menu Asset */}
            {/* Top bar */}
            <span
                className={`block h-0.5 bg-fg transition-all duration-300 ${isOpen ? "w-6 translate-y-2 rotate-45" : "w-6"}`}
            />
            {/* Middle bar (yellow) */}
            <span
                className={`block h-0.5 bg-yellow transition-all duration-300 ${isOpen ? "w-0 opacity-0" : "w-4 group-hover:w-6"}`}
            />
            {/* Bottom bar */}
            <span
                className={`block h-0.5 bg-fg transition-all duration-300 ${isOpen ? "w-6 -translate-y-2 -rotate-45" : "w-5 group-hover:w-6"}`}
            />
        </button>
    </>)

}

function HamburgerMenu({ isOpen, onClose }: HamburgerMenuProps): JSX.Element {
    return (
        <div className="lg:hidden">
            {/* Backdrop: blurs the page, click to close */}
            <div
                aria-hidden="true"
                onClick={onClose}
                className={`fixed inset-0 z-40 bg-bg/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
            />

            {/* Drawer: slides in from the right */}
            <div
                id="mobile-menu"
                inert={!isOpen}
                className={hamburgerListStyle + `${isOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                <HamburgerListItems onClose={onClose} />
            </div>
        </div >
    );
}

function Navbar(): JSX.Element {

    // State variable to track if menu is open
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <>
            <nav className={navStyle}>
                <div className={navRowStyle}>
                    <Logo />

                    <div className="flex items-center gap-7">
                        <div className="hidden lg:flex">
                            <NavListItems />
                        </div>
                        <a href="/resume.pdf" className={resumeDownloadStyle}>
                            Résumé PDF <span>↓</span>
                        </a>
                        <div className="relative z-60 lg:hidden">
                            <Hamburger isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
                        </div>
                    </div>
                </div>

                <HamburgerMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
            </nav>
        </>
    );
}

export default Navbar;
