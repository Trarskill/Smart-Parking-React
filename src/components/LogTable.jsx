// src/components/LogTable.jsx

export default function LogTable({ logs }) {
  return (
    <div className="bg-mint rounded shadow-md p-0 md:p-2 min-h-[300px]">
      <div className="overflow-x-auto w-full p-2 md:p-0">
        <table className="w-full min-w-[420px] text-left text-sm text-graphite-dark-blue border-collapse">
          <thead>
            <tr className="text-graphite-dark border-b border-graphite">
              <th className="text-log-title px-4 py-3">Номер</th>
              <th className="text-log-title px-4 py-3">Сектор</th>
              <th className="text-log-title px-4 py-3">Час</th>
              <th className="text-log-title px-4 py-3">Статус</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4 text-graphite-dark font-medium">
                  Очікування подій...
                </td>
              </tr>
            ) : (
              
              logs.map((log) => (
                <tr key={log.id} className="border-b border-mint-dark/20 hover:bg-white/30 transition-colors">
                  <td className="text-body px-4 py-3 font-medium">{log.plate}</td>
                  <td className="text-body px-4 py-3">{log.sector}</td>
                  <td className="text-body px-4 py-3 text-graphite-dark">{log.time}</td>
                  <td className="text-body px-4 py-3 whitespace-nowrap">
                    
                    <span className={log.type === "В'їзд" ? "status-badge-in" : "status-badge-out"}>
                      {log.type}
                    </span>

                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}