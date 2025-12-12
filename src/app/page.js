import StatsCard from "@/components/Statscard";
import ActivityCard from "@/components/ActivityCard";
import Bar from "@/components/TopBar";
import Sidebar from "@/components/Sidebar";
import ChartCard from "@/components/Chartcard";

function Page() {
  return (
    <div className="flex w-full">
      <div>
        <Sidebar />
      </div>

      <main className="flex-1 p-6 space-y-8">

        <Bar />

        <div className="grid grid-cols-4 gap-4">
          <StatsCard title="Emails Sent" value="12,340" change="+8%" />
          <StatsCard title="Replies" value="1,240" change="+12%" />
          <StatsCard title="Meetings Booked" value="123" change="+15%" />
          <StatsCard title="Reply Rate" value="10.1%" change="+7.3%" />
        </div>

        <div className="grid grid-cols-2 gap-6">
            <ChartCard/>
        </div>

        <div className="space-y-4">
          <ActivityCard
            color="#e0f0ff"
            text="Generated 47 AI emails using Playbook v1.0"
            time="2 hrs ago"
          />

          <ActivityCard
            color="#d8ffe6"
            text="Identified 6 positive replies from recent campaigns"
            time="4 hrs ago"
          />

          <ActivityCard
            color="#f1e8ff"
            text="Recommended adjusting Follow-up #2 timing"
            time="6 hrs ago"
          />

          <ActivityCard
            color="#ffe6c9"
            text="Flagged 12 low-quality emails for review"
            time="22 mins ago"
          />

          <ActivityCard
            color="#ffd6d6"
            text="Paused sending due to inbox warming schedule"
            time="1 hour ago"
          />
        </div>
      </main>
    </div>
  );
}
export default Page