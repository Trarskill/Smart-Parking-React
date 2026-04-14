import { useState, useEffect } from 'react';
import { generateRandomPlate, getCurrentTimeFormatted, getRandomInt } from '../utils/randomUtils';

// Функція для генерації масиву місць паркінгу
const generateSpots = (count, currentSpots = []) => {
  if (count === currentSpots.length) return currentSpots;
  if (count < currentSpots.length) return currentSpots.slice(0, count);

  const newSpots = [...currentSpots];
  for (let i = currentSpots.length; i < count; i++) {
    const sectorLetter = String.fromCharCode(65 + Math.floor(i / 10));
    const spotNumber = String((i % 10) + 1).padStart(2, '0');
    newSpots.push({
      id: `spot-${sectorLetter}-${spotNumber}-${i}`,
      sector: `${sectorLetter}-${spotNumber}`,
      isFree: true
    });
  }
  return newSpots;
};

// Кастомний хук для логіки паркінгу
export function useParkingSystem() {
  // Завантажуємо збережений стан або використовуємо стандартний
  const loadState = () => {
    const saved = localStorage.getItem('smartParkingData');
    if (saved) return JSON.parse(saved);
    return null;
  };
  const initialState = loadState();

  // Ініціалізуємо стани збереженими даними АБО стандартними (55 місць, 7 сек)
  const [settings, setSettings] = useState(initialState?.settings || { totalSpots: 55, simSpeed: 7 });
  const [parkingSpots, setParkingSpots] = useState(initialState?.parkingSpots || generateSpots(55));
  const [logs, setLogs] = useState(initialState?.logs || []);
  const [avgTime, setAvgTime] = useState(initialState?.avgTime || 39);
  
  const [secondsSinceUpdate, setSecondsSinceUpdate] = useState(0);
  const resetUpdateTimer = () => setSecondsSinceUpdate(0);

  // Зберігаємо стан у localStorage при кожній зміні
  useEffect(() => {
    const stateToSave = { settings, parkingSpots, logs, avgTime };
    localStorage.setItem('smartParkingData', JSON.stringify(stateToSave));
  }, [settings, parkingSpots, logs, avgTime]);

  // Функція для кліку по місцю
  const toggleSpot = (id) => {
    const spotToChange = parkingSpots.find(s => s.id === id);
    if (!spotToChange) return;

    const newStatus = !spotToChange.isFree;

    // Оновлюємо статус місця
    setParkingSpots(prev => prev.map(s => 
        s.id === id ? { ...s, isFree: newStatus } : s
    ));

    // Додаємо новий лог і обрізаємо до 8 останніх  
    const newLog = {
      id: Date.now() + Math.random(),
      plate: generateRandomPlate(),
      sector: spotToChange.sector,
      time: getCurrentTimeFormatted(),
      type: newStatus ? 'Виїзд' : "В'їзд"
    };

    setLogs(prev => [newLog, ...prev].slice(0, 8));
    resetUpdateTimer();
  };

  // Функція для оновлення налаштувань
  const updateSettings = (newSpots, newSpeed) => {
    setSettings({ totalSpots: newSpots, simSpeed: newSpeed });
    // Змінюємо кількість місць
    setParkingSpots(prev => generateSpots(newSpots, prev));
    resetUpdateTimer();
  };

  // Автоматична симуляція
  useEffect(() => {
    // Використовуємо settings.simSpeed (переводимо секунди в мілісекунди)
    const simulationTimer = setInterval(() => {
      if (parkingSpots.length === 0) return;

      // Генеруємо випадковий час паркування для статистики
      setAvgTime(getRandomInt(10, 40));

      // Випадковим чином змінюємо статус одного з місць
      setParkingSpots(prevSpots => {
        const randomIndex = Math.floor(Math.random() * prevSpots.length);
        const spotToChange = prevSpots[randomIndex];
        if (!spotToChange) return prevSpots;
        
        const newStatus = !spotToChange.isFree;

        setLogs(prevLogs => {
          const newLog = {
            id: Date.now() + Math.random(),
            plate: generateRandomPlate(),
            sector: spotToChange.sector,
            time: getCurrentTimeFormatted(),
            type: newStatus ? 'Виїзд' : "В'їзд"
          };
          return [newLog, ...prevLogs].slice(0, 8);
        });

        const newSpots = [...prevSpots];
        newSpots[randomIndex] = { ...spotToChange, isFree: newStatus };
        return newSpots;
      });

      // Скидаємо таймер оновлення при кожній симуляції
      resetUpdateTimer();
    }, settings.simSpeed * 1000); 

    // Очищаємо таймер при розмонтуванні або зміні швидкості симуляції
    return () => clearInterval(simulationTimer);
  }, [settings.simSpeed, parkingSpots.length]);

  // Таймер для відображення часу з останнього оновлення
  useEffect(() => {
    const clockTimer = setInterval(() => {
      setSecondsSinceUpdate(prev => prev + 1);
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);
  
  // Повертаємо все необхідне для роботи додатку
  return {
    parkingSpots,
    logs,
    avgTime,
    settings,
    updateSettings,
    toggleSpot,
    secondsSinceUpdate
  };
}