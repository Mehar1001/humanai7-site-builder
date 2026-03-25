import Dashboard from "@/components/Dashboard";
import Navbar from "@/components/Navbar";
import CursorGlow from "@/components/CursorGlow";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="noise" />
      <CursorGlow />
      <Navbar />
      <Dashboard />
    </main>
  );
}
