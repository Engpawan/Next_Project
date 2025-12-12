function ActivityCard({ color, text, time }) {
  return (
    <div
      className={`p-4 rounded-xl shadow-md flex justify-between items-center`}
      style={{ backgroundColor: color }}
    >
      <span className="font-medium">{text}</span>
      <span className="text-sm text-gray-700">{time}</span>
    </div>
  );
}
export default ActivityCard