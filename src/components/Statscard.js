function StatsCard({ title, value, change, icon }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md flex flex-col gap-2">
      <span className="text-gray-500">{title}</span>
      <span className="text-3xl font-bold">{value}</span>
      <span className="text-green-600 font-medium">{change}</span>
    </div>
  );
}
export default StatsCard