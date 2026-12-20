
function StatCard({ title, value, icon, color, description }) {
  return (
    <div className="stat-card">

      <div className="stat-info">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{description}</span>
      </div>

      <div
        className="stat-icon"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

    </div>
  );
}

export default StatCard;
