import { Link } from 'react-router-dom'
import LatestCoins from "./Components/LatestCoins";

export default function Home() {
    return (
        <div className="bg-gradient-to-b from-blue-50 via-white to-blue-100 min-h-[calc(100vh-120px)] flex flex-col justify-center rounded rounded-2xl">
            {/* Hero section */}
            <section className="text-center py-20 px-4">
                <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4 drop-shadow-sm">
                    Каталог пам’ятних монет України
                </h1>
                <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Відкрийте історію України через пам’ятні монети Національного банку —
                    кожна монета розповідає свою унікальну історію, сповнену культури, боротьби та гордості.
                </p>
                <Link
                    to="/catalog"
                    className="inline-block bg-blue-700 text-white text-lg px-8 py-3 rounded-full shadow-md hover:bg-blue-800 transition transform hover:-translate-y-0.5"
                >
                    Переглянути каталог
                </Link>
            </section>

            {/* Features section */}
            <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-6 pb-16">
                <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
                    <h3 className="text-xl font-semibold text-blue-700 mb-2">Багатий каталог</h3>
                    <p className="text-gray-600">
                        Зібрано десятки пам’ятних монет України з детальними описами та фотографіями.
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
                    <h3 className="text-xl font-semibold text-blue-700 mb-2">Історична цінність</h3>
                    <p className="text-gray-600">
                        Кожна монета — це частина історії, присвячена важливим подіям і людям нашої держави.
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
                    <h3 className="text-xl font-semibold text-blue-700 mb-2">Освітній ресурс</h3>
                    <p className="text-gray-600">
                        Сайт створений не лише для колекціонерів, але й для всіх, хто хоче пізнати Україну через нумізматику.
                    </p>
                </div>
            </section>
            <LatestCoins />
        </div>
    )
}
