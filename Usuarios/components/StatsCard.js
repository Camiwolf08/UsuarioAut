function StatsCard({ title, value, icon, color, trend }) {
  try {
    const colorMap = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
      green: { bg: 'bg-green-100', text: 'text-green-600' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600' }
    };

    const colors = colorMap[color] || colorMap.blue;
    const trendPositive = trend.startsWith('+');

    return (
      <div className="card" data-name="stats-card" data-file="components/StatsCard.js">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center`}>
            <div className={`icon-${icon} text-xl ${colors.text}`}></div>
          </div>
          <span className={`text-sm font-medium ${trendPositive ? 'text-green-600' : 'text-red-600'}`}>
            {trend}
          </span>
        </div>
        <h3 className="text-2xl font-bold text-[var(--text-dark)] mb-1">{value}</h3>
        <p className="text-sm text-[var(--text-light)]">{title}</p>
      </div>
    );
  } catch (error) {
    console.error('StatsCard component error:', error);
    return null;
  }
}