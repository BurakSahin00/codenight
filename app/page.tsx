import { LayoutDashboard, Trophy } from 'lucide-react';

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] bg-gradient-to-br from-surface to-white px-4">
      <div className="flex flex-col items-center gap-4 max-w-xl w-full">
        <div className="flex items-center gap-3 text-primary">
          <LayoutDashboard size={40} />
          <span className="text-4xl font-extrabold tracking-tight">Telco Admin Dashboard</span>
        </div>
        <p className="text-lg text-gray-700 text-center max-w-lg">
          Yönetim panelinizde kullanıcıları, ödülleri ve analizleri modern ve şık bir arayüzle kolayca yönetin.
        </p>
        <div className="flex gap-4 mt-4">
          <a href="/dashboard" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg shadow hover:bg-primary/90 transition font-semibold text-lg">
            <LayoutDashboard size={20} /> Dashboard'a Git
          </a>
          <a href="/challenges" className="inline-flex items-center gap-2 bg-accent text-sidebar-bg px-6 py-3 rounded-lg shadow hover:bg-accent/90 transition font-semibold text-lg">
            <Trophy size={20} /> Challenge'lar
          </a>
        </div>
      </div>
    </section>
  );
}
