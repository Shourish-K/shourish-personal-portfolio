import type { JSX } from "react";

// Style variables
const logoBox: string = "flex size-12 shrink-0 items-center justify-center rounded-md border-2 border-solid border-white bg-yellow font-display text-xl font-bold text-black"
const navStyle: string = "flex justify-between gap-4 border-b-5 border-solid border-b-yellow bg-nav px-8 py-6"
const resumeDownloadStyle: string = "px-6 py-2 rounded-sm border-2 border-solid border-white font-body font-semibold shadow-[4px_4px_0_var(--color-yellow)]"

// Data variables
const navItems: string[] = ['About', 'Toolbox', 'Experience', 'Work', 'Contact'];

function NavListItems(): JSX.Element {
    return (<>
        <ul className="flex gap-7">
            {navItems.map((navItem: string): JSX.Element => <li>{navItem}</li>)}
        </ul>
    </>)
}

function Navbar(): JSX.Element {
    return (
        <>
            <nav className={navStyle}>
                <div className={logoBox}>
                    S
                </div>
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
