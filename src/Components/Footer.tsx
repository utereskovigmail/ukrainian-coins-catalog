import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-gray-100 mt-16">
            <div className="container mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
                {/* Column 1 */}
                <div>
                    <Link to="/" className="flex items-center gap-2 text-blue-800 font-extrabold text-xl h-24">
                        <h1 className={"text-3xl text-white"}>Minted Legacy</h1>
                    </Link>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        Онлайн-каталог пам’ятних монет України — ресурс, який зберігає історію
                        та культуру нашої держави через нумізматику.
                    </p>
                </div>

                {/* Column 2 */}
                <div>
                    <h3 className="text-xl font-semibold mb-3 text-white">Навігація</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/" className="hover:text-white transition">
                                Головна
                            </Link>
                        </li>
                        <li>
                            <Link to="/catalog" className="hover:text-white transition">
                                Каталог
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="hover:text-white transition">
                                Про проєкт
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="text-xl font-semibold mb-3 text-white">Ми в мережі</h3>
                    <div className="flex space-x-4">
                        <a
                            href="#"
                            className="hover:scale-110 transition"
                            aria-label="Facebook"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                className="w-6 h-6 text-gray-300 hover:text-white"
                            >
                                <path d="M22 12a10 10 0 1 0-11.6 9.87v-6.99h-2.5V12h2.5V9.8c0-2.46 1.46-3.83 3.7-3.83 1.07 0 2.18.19 2.18.19v2.4h-1.23c-1.21 0-1.58.75-1.58 1.52V12h2.69l-.43 2.88h-2.26v6.99A10 10 0 0 0 22 12z" />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="hover:scale-110 transition"
                            aria-label="Instagram"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                className="w-6 h-6 text-gray-300 hover:text-white"
                            >
                                <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zm-5 3.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm4.75-2.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="hover:scale-110 transition"
                            aria-label="Twitter"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                className="w-6 h-6 text-gray-300 hover:text-white"
                            >
                                <path d="M22.46 6c-.77.35-1.6.59-2.46.7a4.25 4.25 0 0 0 1.88-2.34 8.53 8.53 0 0 1-2.7 1.03A4.22 4.22 0 0 0 16.1 4a4.23 4.23 0 0 0-4.23 4.23c0 .33.04.65.1.96A12 12 0 0 1 3.1 5.1a4.25 4.25 0 0 0-.57 2.13 4.23 4.23 0 0 0 1.88 3.52 4.21 4.21 0 0 1-1.91-.53v.05a4.25 4.25 0 0 0 3.39 4.15 4.18 4.18 0 0 1-1.9.07 4.24 4.24 0 0 0 3.95 2.94A8.48 8.48 0 0 1 2 19.54 12 12 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.35-.01-.53A8.18 8.18 0 0 0 22.46 6z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="text-center text-gray-300 text-sm border-t border-blue-600 py-4">
                © {new Date().getFullYear()} CoinUA — Каталог пам’ятних монет України. Всі права захищені.
            </div>
        </footer>
    )
}
