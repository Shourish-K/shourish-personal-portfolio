import type { JSX, MouseEvent } from 'react'

// Style variables
const sectionStyle: string = "group hero-grid relative flex min-h-[calc(100dvh-200px)] items-center px-8 md:pl-24 lg:pl-40 xl:pl-56 2xl:pl-72"
const gridGlowStyle: string = "hero-grid-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
const nameStyle: string = "flex flex-col font-extrabold font-display text-[clamp(68px,11vw,148px)] text-fg leading-[0.88] tracking-[-0.04em]"
const descriptionStyle: string = "font-body font-normal text-[clamp(16px,2.6vw,42px)] leading-[1.22] tracking-[-0.01em] text-fg"
const workButtonStyle: string = "self-start px-[1.6em] py-[0.8em] rounded-sm border-2 border-fg font-semibold text-fg bg-bg shadow-[4px_4px_0_var(--color-yellow)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:border-bg hover:border-t-fg hover:border-l-fg hover:bg-yellow hover:text-bg hover:shadow-[3px_3px_0_var(--color-cyan)] active:translate-x-[5px] active:translate-y-[5px] active:shadow-none"

// Moves the grid glow to the cursor. Writes CSS variables directly
// instead of using state, so mouse movement causes no re-renders.
function trackCursor(event: MouseEvent<HTMLElement>): void {
    const section = event.currentTarget
    const rect = section.getBoundingClientRect()
    section.style.setProperty('--x', `${event.clientX - rect.left}px`)
    section.style.setProperty('--y', `${event.clientY - rect.top}px`)
}

function Hero(): JSX.Element {
    return (
        <>
            <section className={sectionStyle} onMouseMove={trackCursor}>
                <div aria-hidden="true" className={gridGlowStyle} />
                <div className="relative flex flex-col gap-7">
                    <h1 className={nameStyle}>
                        <span>Shourish</span>
                        <span>Kothawale</span>
                    </h1>
                    <p className={descriptionStyle}>
                        <span className="block">Recent CS graduate building full-stack AI solutions,</span>
                        <span className="block font-semibold">from raw data to a working product.</span>
                    </p>
                    <div className="flex items-center gap-[clamp(20px,2.6vw,40px)] text-[clamp(16px,1.4vw,24px)]">
                        <a href="#work" className={workButtonStyle}>
                            See my work <span>↓</span>
                        </a>
                        <a href="/resume.pdf" className="underline decoration-yellow underline-offset-8 transition-all duration-200 hover:text-yellow hover:decoration-cyan hover:underline-offset-10">
                            Download résumé
                        </a>
                    </div>
                </div>
            </section >
        </>
    )
}

export default Hero
