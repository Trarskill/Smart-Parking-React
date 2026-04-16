import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import SettingsModal from './components/SettingsModal';
import Statistics from './pages/Statistics';
import ParkingMap from './pages/ParkingMap';
import About from './pages/About';

// Імпортуємо кастомний хук для логіки паркінгу
import { useParkingSystem } from './hooks/useParkingSystem';

function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const { parkingSpots, logs, avgTime, toggleSpot, secondsSinceUpdate, settings, updateSettings, isConnected } = useParkingSystem();
  
  const totalSpots = parkingSpots.length;
  const availableCount = parkingSpots ? parkingSpots.filter(s => s.isFree).length : 0;
  const occupancyRate = totalSpots > 0 ? ((totalSpots - availableCount) / totalSpots * 100).toFixed(1) : 0;

  return (
    // Використовуємо BrowserRouter для маршрутизації між сторінками
    <BrowserRouter>
      <div className="min-h-screen bg-graphite-light font-sans pb-10">

        {!isConnected && (
          <div className="bg-red-500 text-white text-center py-2 font-bold text-sm uppercase tracking-widest shadow-md sticky top-0 z-50 w-full">
            ⚠️ Connection Lost. Намагаємося відновити зв'язок із сервером...
          </div>
        )}

        <Header onOpenSettings={() => setIsSettingsOpen(true)} />

        <div className="w-full min-h-screen bg-graphite-light px-0 py-4 md:p-4 shadow-md">
          {/* Routes - це місце, куди будуть підставлятися сторінки */}
          <Routes>
            <Route path="/" element={
              <Statistics
                total={totalSpots}
                available={availableCount}
                rate={occupancyRate}
                logs={logs}
                avgTime={avgTime}
                seconds={secondsSinceUpdate}
                isConnected={isConnected}
              />
            } />
            <Route path="/map" element={
              <ParkingMap
                spots={parkingSpots}
                onSpotClick={toggleSpot}
                seconds={secondsSinceUpdate}
                isConnected={isConnected}
              />
            } />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

        <SettingsModal 
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          currentSettings={settings}
          onSaveSettings={updateSettings}
        />

      </div>
    </BrowserRouter>
  );
}

export default App;