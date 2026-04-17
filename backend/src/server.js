const express = require('express');
const cors = require('cors');

const { generateRandomPlate, getCurrentTimeFormatted, getRandomInt, generateSpots } = require('./utils/randomUtils');

const app = express();
app.use(cors());
app.use(express.json()); // Дозволяє серверу читати JSON з тіла POST-запитів

// --- ГЛОБАЛЬНИЙ СТАН СЕРВЕРА ---
let settings = { totalSpots: 55, simSpeed: 7 };
let parkingSpots = generateSpots(settings.totalSpots);
let logs = [];
let avgTime = 39;
let simulationInterval = null;

// --- ЛОГІКА СИМУЛЯЦІЇ ---
const startSimulation = () => {
    if (simulationInterval) clearInterval(simulationInterval);
    
    simulationInterval = setInterval(() => {
        if (parkingSpots.length === 0) return;

        avgTime = getRandomInt(10, 40);

        const randomIndex = Math.floor(Math.random() * parkingSpots.length);
        const spotToChange = parkingSpots[randomIndex];
        const newStatus = !spotToChange.isFree;

        // Змінюємо статус місця
        parkingSpots[randomIndex] = { ...spotToChange, isFree: newStatus };

        // Додаємо лог
        const newLog = {
            id: Date.now() + Math.random(),
            plate: generateRandomPlate(),
            sector: spotToChange.sector,
            time: getCurrentTimeFormatted(),
            type: newStatus ? 'Виїзд' : "В'їзд"
        };
        logs = [newLog, ...logs].slice(0, 8); // Зберігаємо тільки 8 останніх

        console.log(`[Симуляція] Сектор ${spotToChange.sector}: ${newLog.type}`);
    }, settings.simSpeed * 1000);
};

// Запускаємо симуляцію при старті сервера
startSimulation();

// --- API ЕНДПОІНТИ ---

// GET /api/status - Повертає поточний стан системи
app.get('/api/status', (req, res) => {
    res.json({
        settings,
        parkingSpots,
        logs,
        avgTime
    });
});

// POST /api/settings - Зберігає нові налаштування
app.post('/api/settings', (req, res) => {
    const { totalSpots, simSpeed } = req.body;
    
    if (totalSpots >= 21 && totalSpots <= 99 && simSpeed >= 2 && simSpeed <= 60) {
        settings = { totalSpots, simSpeed };
        parkingSpots = generateSpots(totalSpots, parkingSpots); // Перемальовуємо місця
        startSimulation(); // Перезапускаємо таймер з новою швидкістю
        
        console.log(`[Налаштування] Оновлено: ${totalSpots} місць, швидкість ${simSpeed}с`);
        res.json({ message: "Налаштування успішно оновлено", settings });
    } else {
        res.status(400).json({ error: "Некоректні дані налаштувань" });
    }
});

// POST /api/toggle - Ручна зміна статусу місця (клік по мапі)
app.post('/api/toggle', (req, res) => {
    const { id } = req.body;
    const spotIndex = parkingSpots.findIndex(s => s.id === id);
    
    if (spotIndex !== -1) {
        const spot = parkingSpots[spotIndex];
        const newStatus = !spot.isFree;
        
        parkingSpots[spotIndex] = { ...spot, isFree: newStatus };
        
        const newLog = {
            id: Date.now() + Math.random(),
            plate: generateRandomPlate(),
            sector: spot.sector,
            time: getCurrentTimeFormatted(),
            type: newStatus ? 'Виїзд' : "В'їзд"
        };
        logs = [newLog, ...logs].slice(0, 8);
        
        console.log(`[Ручний клік] Сектор ${spot.sector}: ${newLog.type}`);
        res.json({ success: true, spot: parkingSpots[spotIndex] });
    } else {
        res.status(404).json({ error: "Місце не знайдено" });
    }
});

// Додано ендпоїнт для Healthcheck Docker'а
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

// --- ЗАПУСК СЕРВЕРА ---

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Сервер запущено у режимі ${process.env.NODE_ENV || 'development'}`);
    console.log(`Слухаємо порт: ${PORT}`);
});