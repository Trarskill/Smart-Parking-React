import Widget from '../components/Widget';
import LogTable from '../components/LogTable';

export default function Statistics({ total, available, rate, logs, avgTime, seconds, isConnected }) {
  return (
    <main className="w-full max-w-[1200px] bg-graphite-very-light mx-auto rounded-lg shadow-md p-4 md:p-8 border border-graphite-very-light">
        <div className="text-center mb-4 px-4 md:px-0">
            <h1 className="text-3xl font-bold text-graphite-dark-blue mb-2">Панель статистики секторів паркінга</h1>
            <p className={`text-sm ${isConnected ? 'text-graphite-dark' : 'text-red-500 font-bold'}`}>
                    {isConnected
                        ? `Система працює стабільно. Оновлено: ${seconds} сек. тому`
                        : "⚠️ З'єднання нестабільне. Очікування даних..."}
            </p>
        </div>
        
        <section className="flex flex-wrap justify-center gap-6 mb-10">
            <Widget label="Загальна кількість місць" value={total} iconSrc="/assets/icons/car.png" />
            <Widget label="Вільних місць на разі" value={available} iconSrc="/assets/icons/check.png" />
            <Widget label="Середній час перебування" value={avgTime} unit="хв" iconSrc="/assets/icons/clock.png" />
            <Widget label="Заповненість сектора" value={rate} unit="%" iconSrc="/assets/icons/arrow.png" />
        </section>
        
        <section className="bg-mint-light rounded-lg p-4 md:p-6 w-full overflow-hidden">
            <h2 className="text-lg font-bold text-graphite-dark-blue mb-2 px-2">Останні події</h2>
            
            <LogTable logs={logs} />

        </section>
    </main>
  );
}