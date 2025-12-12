function Bar() {
  return (
    <div className="flex justify-between items-center p-6">
      <div>
        <h2 className="text-3xl font-bold">Good morning, Admin 👋</h2>
        <p className="text-gray-500">Here’s how your AI SDR performed in the last 7 days.</p>
      </div>

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-gray-200 rounded-lg">Upload Leads</button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">New Campaign</button>
      </div>
    </div>
  );
}
export default Bar