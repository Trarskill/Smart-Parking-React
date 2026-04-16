import { useState, useEffect } from 'react';

// URL на бекенд-сервера
const API_URL = 'http://localhost:5000/api';

// Кастомний хук для логіки паркінгу
export function useParkingSystem() {
  // Стан для зберігання даних, отриманих з сервера
  const [settings, setSettings] = useState({ totalSpots: 55, simSpeed: 7 });
  const [parkingSpots, setParkingSpots] = useState([]);
  const [logs, setLogs] = useState([]);
  const [avgTime, setAvgTime] = useState(0);
  
  const [secondsSinceUpdate, setSecondsSinceUpdate] = useState(0);
  
  // Стан для відстеження підключення до сервера
  const [isConnected, setIsConnected] = useState(true);

  // Функція отримання даних із сервера (GET)
  const fetchStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/status`);
      if (!response.ok) throw new Error('Помилка сервера');
      
      const data = await response.json();
      
      // Якщо дані успішно отримано, оновлюємо стан і статус підключення
      setSettings(data.settings);
      setParkingSpots(data.parkingSpots);
      setLogs(data.logs);
      setAvgTime(data.avgTime);

      // Відновлюємо підключення, якщо його не було
      if (!isConnected) setIsConnected(true); 
    } catch (error) {
      console.error('Не вдалося з\'єднатися з сервером:', error);
      setIsConnected(false);
    }
  };

  // Відправка команди на зміну статусу місця (POST)
  const toggleSpot = async (id) => {
    try {
      const response = await fetch(`${API_URL}/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      
      if (response.ok) {
        // Одразу оновлюємо дані після успішної зміни
        fetchStatus(); 
        setSecondsSinceUpdate(0);
      }
    } catch (error) {
      setIsConnected(false);
    }
  };

  // Відправка нових налаштувань (POST)
  const updateSettings = async (newSpots, newSpeed) => {
    try {
      const response = await fetch(`${API_URL}/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ totalSpots: newSpots, simSpeed: newSpeed })
      });
      
      if (response.ok) {
        fetchStatus();
        setSecondsSinceUpdate(0);
      }
    } catch (error) {
      setIsConnected(false);
    }
  };

  // Опитування сервера (Polling) кожну 1 секунду
  useEffect(() => {
    fetchStatus(); // Перший запит при завантаженні

    const pollingInterval = setInterval(() => {
      fetchStatus();
    }, 1000); // Запитуємо сервер кожну секунду

    return () => clearInterval(pollingInterval);
  }, [isConnected]); // Додаємо isConnected, щоб ефект мав свіжі дані

  // Лічильник секунд на фронтенді (для красивого таймера)
  useEffect(() => {
    let clockTimer;
    
    if (isConnected) {
      // Запускаємо таймер тільки якщо є зв'язок
      clockTimer = setInterval(() => {
        setSecondsSinceUpdate(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (clockTimer) clearInterval(clockTimer);
    };
  }, [isConnected]); // Таймер залежить від статусу підключення

  // Скидаємо лічильник секунд при отриманні нового логу (нової події)
  useEffect(() => {
    
    if (logs.length > 0) {
      setSecondsSinceUpdate(0);
    }
  }, [logs[0]?.id]);

  // Повертаємо все необхідне для роботи додатку
  return {
    parkingSpots,
    logs,
    avgTime,
    settings,
    updateSettings,
    toggleSpot,
    secondsSinceUpdate,
    isConnected
  };
}