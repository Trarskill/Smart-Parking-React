// src/components/Widget.jsx

export default function Widget({ label, value, unit, iconSrc }) {
  return (
    <article className="widget-card">
      <main className="widget-icon-column">
        <div className="widget-icon-wrapper">
          {iconSrc ? (
            <img src={iconSrc} alt={`${label} icon`} className="w-10 h-10 object-contain" />
          ) : (
             <div className="w-8 h-8 font-bold text-xs">ICON</div>
          )}
        </div>
      </main>
      <div className="widget-info-column">
        <span className="widget-title">{label}</span>
        <div className="flex items-baseline gap-1">
          <span className="widget-value">{value}</span>
          {unit && <span className="text-sm font-medium text-graphite-dark">{unit}</span>}
        </div>
      </div>
    </article>
  );
}