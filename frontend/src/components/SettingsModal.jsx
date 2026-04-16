// src/components/SettingsModal.jsx

import { useState, useEffect } from 'react';

export default function SettingsModal({ isOpen, onClose, currentSettings, onSaveSettings }) {
  // Локальний стан для полів форми
  const [spots, setSpots] = useState(55);
  const [speed, setSpeed] = useState(7);
  const [msg, setMsg] = useState("");

  // Коли вікно відкривається, підставляємо туди актуальні налаштування з пам'яті
  useEffect(() => {
    if (isOpen) {
      setSpots(currentSettings.totalSpots);
      setSpeed(currentSettings.simSpeed);
      setMsg("");
    }
    //
  }, [isOpen]);

  if (!isOpen) return null;

  // Обробник сабміту форми
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Викликаємо функцію збереження, передаючи числа
    onSaveSettings(Number(spots), Number(speed));
    
    // Повідомлення тримається 1.8 секунди
    setMsg("Settings applied!");
    
    setTimeout(() => {
      // Закриваємо вікно вже після того, як повідомлення показалося
      onClose();
      // Очищуємо повідомлення вже ПІСЛЯ того, як вікно зачиниться (опційно)
      setMsg(""); 
    }, 1800);
  };

  return (
    <div className="fixed inset-0 bg-graphite-dark-blue/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-[400px]">
        <h2 className="text-xl font-bold text-graphite-dark-blue mb-4">Налаштування системи</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm px-1 text-graphite-dark mb-1">Кількість місць парковки (21-99):</label>
            <input 
              type="number" min="21" max="99" required
              value={spots}
              onChange={(e) => setSpots(e.target.value)}
              className="w-full border border-graphite-light rounded px-3 py-2 text-graphite-dark-blue outline-none focus:border-mint-dark" 
            />
          </div>
          <div>
            <label className="block text-sm px-1 text-graphite-dark mb-1">Швидкість симуляції (сек):</label>
            <input 
              type="number" min="2" max="60" required
              value={speed}
              onChange={(e) => setSpeed(e.target.value)}
              className="w-full border border-graphite-light rounded px-3 py-2 text-graphite-dark-blue outline-none focus:border-mint-dark" 
            />
            <label className="block text-xs px-1 text-graphite-dark mb-1">(максимум 60 секунд)</label>
          </div>
          
          {msg && <div className="text-sm font-bold text-mint-dark text-center mt-2">{msg}</div>}
          
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border border-graphite-light text-graphite-dark hover:bg-graphite-very-light transition-colors">Скасувати</button>
            <button type="submit" className="px-4 py-2 rounded bg-mint-dark text-white font-bold hover:bg-mint-very-dark transition-colors">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}