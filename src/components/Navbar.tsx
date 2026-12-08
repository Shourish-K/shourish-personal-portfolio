import type { JSX } from "react";

// Style variables

const logoBox: string = "flex size-12 items-center justify-center rounded-md border-2 border-solid border-white bg-yellow font-display text-xl font-bold text-black"
const navStyle: string = "flex border-b-5 border-solid border-b-yellow bg-nav px-8 py-6"

function Navbar(): JSX.Element {
    return (
        <>
            <nav className={navStyle}>
                <div className={logoBox}>
                    S
                </div>
            </nav>
        </>
    );
}

export default Navbar;
