export default function LatestCoins() {
    const coins = [
        {
            id: 1,
            title: 'Євро-2012 100 грн',
            year: 2012,
            img: '/imgs/ euro.jpg',
        },
        {
            id: 2,
            title: 'Маріуполь – місто Герой',
            year: 2023,
            img: '/imgs/50_hryvna_To_the_30th_anniversary_of_Ukraine\'s_independence_2021_silver_obverse.jpg',
        },
        {
            id: 3,
            title: 'Боспо́рське ца́рство',
            year: 2010,
            img: '/imgs/bosporus-kingdom-reverse.jpg'
        },
    ]

    return (
        <section className="bg-white py-12 mt-12 rounded-3xl shadow-inner">
            <div className="container mx-auto px-6">
                <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-blue-600 via-teal-500 to-green-400 bg-clip-text text-transparent mb-10">
                    Найдорожчі монети
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {coins.map((coin) => (
                        <div
                            key={coin.id}
                            className="bg-gray-50 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition overflow-hidden"
                        >
                            <img
                                src={coin.img}
                                alt={coin.title}
                                className="w-full h-56 object-cover"
                            />
                            <div className="p-5 text-center">
                                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                                    {coin.title}
                                </h3>
                                <p className="text-sm text-gray-600">Рік випуску: {coin.year}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
