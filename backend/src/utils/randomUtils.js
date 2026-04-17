const generateRandomPlate = () => {
    const letters = "АВЕКМНОРСТХІ"; 
    const randL = () => letters[Math.floor(Math.random() * letters.length)];
    const randN = () => Math.floor(Math.random() * 10);
    return `${randL()}${randL()} ${randN()}${randN()}${randN()}${randN()} ${randL()}${randL()}`;
};

const getCurrentTimeFormatted = () => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
};

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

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

// Експортуємо функції у стилі Node.js (CommonJS)
module.exports = {
    generateRandomPlate,
    getCurrentTimeFormatted,
    getRandomInt,
    generateSpots
};