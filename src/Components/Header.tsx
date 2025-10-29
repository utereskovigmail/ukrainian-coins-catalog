import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `px-4 py-2 rounded-md transition ${
            isActive
                ? 'bg-blue-700 text-white shadow-md'
                : 'text-gray-700 hover:bg-blue-100 hover:text-blue-800'
        }`

    return (
        <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 shadow-sm h-24">
            <nav className="container mx-auto flex items-center justify-between px-4 py-3 md:py-4 h-full">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-blue-800 font-extrabold text-xl h-full">
                    <div className={"h-full flex items-center"}>
                        <img className={"h-[120%] w-auto"} src="/imgs/logo.png" alt=""/>
                    </div>
                    <h1 className={"text-2xl"}>Minted Legacy</h1>
                </Link>

                {/* Desktop nav */}
                <ul className="hidden md:flex gap-4 text-lg font-medium">
                    <li><NavLink to="/" className={navLinkClass}>Головна</NavLink></li>
                    <li><NavLink to="/catalog" className={navLinkClass}>Каталог</NavLink></li>
                    <li><NavLink to="/about" className={navLinkClass}>Про проєкт</NavLink></li>
                </ul>

                {/* Mobile menu button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-3xl text-blue-800 focus:outline-none"
                >
                    {menuOpen ? '✖️' : '☰'}
                </button>
            </nav>

            {/* Mobile menu dropdown */}
            {menuOpen && (
                <div className="md:hidden bg-white/90 backdrop-blur-lg border-t border-blue-100 shadow-lg">
                    <ul className="flex flex-col items-center py-4 space-y-2 text-lg font-medium">
                        <li><NavLink onClick={() => setMenuOpen(false)} to="/" className={navLinkClass}>Головна</NavLink></li>
                        <li><NavLink onClick={() => setMenuOpen(false)} to="/catalog" className={navLinkClass}>Каталог</NavLink></li>
                        <li><NavLink onClick={() => setMenuOpen(false)} to="/about" className={navLinkClass}>Про проєкт</NavLink></li>
                    </ul>
                </div>
            )}
        </header>
    )
}
