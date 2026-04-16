import ParkingSpot from '../components/ParkingSpot';

export default function ParkingMap({ spots, onSpotClick, seconds, isConnected }) {
    return (
        <main className="w-full max-w-[1200px] min-h-screen bg-graphite-very-light mx-auto rounded-lg px-0 py-6 md:p-8 border-y md:border border-graphite-very-light">
            <div className="text-center mb-4 px-4 md:px-0">
                <h1 className="text-3xl font-bold text-graphite-dark-blue mb-2">Карта секторів паркінга</h1>
                <p className={`text-sm ${isConnected ? 'text-graphite-dark' : 'text-red-500 font-bold'}`}>
                    {isConnected
                        ? `Система працює стабільно. Оновлено: ${seconds} сек. тому`
                        : "⚠️ З'єднання нестабільне. Очікування даних..."}
                </p>
            </div>

            <div className="bg-graphite-light shadow-md rounded-lg p-4 md:p-6 mx-4 md:mx-0 border border-graphite-light">
                <h2 className="text-graphite-dark-blue font-bold mb-4">Схема зайнятих секторів</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2 md:gap-3">
                    {spots.map(spot => (
                        <ParkingSpot
                            key={spot.id}
                            sectorName={spot.sector}
                            isFree={spot.isFree}
                            onClick={() => onSpotClick(spot.id)}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}