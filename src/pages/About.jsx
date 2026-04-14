export default function About() {
  return (
    <main className="w-full max-w-[1200px] min-h-screen bg-graphite-very-light mx-auto rounded-lg shadow-md p-4 md:p-8 border border-graphite-very-light">
        <h1 className="text-3xl font-bold text-center text-graphite-dark-blue mb-8 px-4 md:px-0">
            Про систему Smart Parking Control
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-4 items-stretch px-2 md:px-0">
            <article className="flex-1 bg-white p-4 md:p-8 rounded-[8px] shadow-md border border-graphite-very-light">
                <p className="text-body text-graphite-dark-blue mb-4">
                    Ця система розроблена для автоматизованого моніторингу паркувальних зон у реальному часі.
                </p>
                <p className="text-body text-graphite-dark-blue mb-4">
                    Навігація та контроль навантаженості паркувальних майданчиків – одна з ключових функцій цієї системи. 
                    Через пошук вільного місця парковка автомобіля може займати до 20 хв. 
                    Потенційного водія дратують поневіряння паркувальним майданчиком, і 2/3 автомобілістів готові розвернутись і поїхати в інший парковний майданчик, 
                    де хоча б є табло з числом вільних місць.
                </p>
                <p className="text-body text-graphite-dark-blue">
                    Smart Parking Control дозволяє оптимізувати трафік, зменшити час пошуку вільного місця та контролювати заповненість секторів.
                </p>
            </article>

            <article className="flex-1 bg-white p-4 md:p-8 rounded-[8px] shadow-md border border-graphite-very-light flex items-center justify-center">
                <img src="/public/img/parking-isometric.png" alt="Схема системи Smart Parking" className="w-full max-w-[500px] object-contain" />
            </article>
        </div>
    </main>
  );
}