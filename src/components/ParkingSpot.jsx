// src/components/ParkingSpot.jsx

export default function ParkingSpot({ sectorName, isFree, onClick }) {
  // Визначаємо класи та ресурси на основі статусу місця
  const cardClass = isFree ? 'spot-card-free' : 'spot-card-occupied';
  const wrapperBorder = isFree ? 'border-mint-dark' : 'border-graphite-dark';
  const imageSrc = isFree ? '/public/img/free_place.png' : '/public/img/car_parking.png';

  return (
    <article 
      className={`${cardClass} cursor-pointer transition-transform hover:scale-105`} 
      onClick={onClick}
    >
      
      <div className="spot-label"> {sectorName} </div>
      <div className={`spot-img-wrapper ${wrapperBorder}`}>
        <img 
          src={imageSrc} 
          alt={isFree ? "Free Place" : "Occupied Place"} 
          className="spot-img" 
        />
      </div>
    </article>
  );
}