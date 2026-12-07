import type { JSX } from 'react'

function Navbar(): JSX.Element {
    return (<>
        <nav className="flex py-6 
                            border-solid
                            border-b-4 
                            bg-nav
                            border-b-yellow">
            <div>Logo</div>
        </nav>
    </>)
}

export default Navbar