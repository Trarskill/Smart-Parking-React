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

  const { parkingSpots, logs, avgTime, toggleSpot, secondsSinceUpdate, settings, updateSettings } = useParkingSystem();

  const totalSpots = parkingSpots.length;
  const availableCount = parkingSpots.filter(s => s.isFree).length;
  const occupancyRate = ((totalSpots - availableCount) / totalSpots * 100).toFixed(1);

  return (
    // Використовуємо BrowserRouter для маршрутизації між сторінками
    <BrowserRouter>
      <div className="min-h-screen bg-graphite-light font-sans pb-10">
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
              />
            } />
            <Route path="/map" element={
              <ParkingMap
                spots={parkingSpots}
                onSpotClick={toggleSpot}
                seconds={secondsSinceUpdate}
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