function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-blue-600 to-blue-800 text-white p-5 space-y-6 ">
      <h1 className="text-2xl font-bold">TEST</h1>

      <nav className="space-y-3">
        {["Dashboard", "Inbox", "Drafts", "Campaigns", "Playbooks", "Settings"].map(
          (item, i) => (
            <button
              key={i}
              className="w-full text-left px-4 py-2 rounded-xl hover:bg-white hover:text-blue-600 transition"
            >
              {item}
            </button>
          )
        )}
      </nav>
    </div>
  );
}
export default Sidebar