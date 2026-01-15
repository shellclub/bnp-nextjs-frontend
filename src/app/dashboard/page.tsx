import { auth, signOut } from '@/auth';

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="glass-panel rounded-none border-x-0 border-t-0 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="font-bold text-xl bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">BNP Dashboard</div>
        <div className="flex items-center gap-4">
             <div className="text-sm text-gray-300">
                Logged in as <span className="font-semibold text-white">{session?.user?.name}</span>
             </div>
             <form
                action={async () => {
                  'use server';
                  await signOut();
                }}
              >
                <button className="bg-red-500/20 hover:bg-red-500/40 text-red-400 px-4 py-2 rounded-lg text-sm transition-colors">
                  Sign Out
                </button>
             </form>
        </div>
      </nav>

      <main className="p-8 max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel p-6">
                <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Production</h3>
                <p className="text-3xl font-bold mt-2">1,234 <span className="text-sm font-normal text-gray-500">units</span></p>
                <div className="mt-4 text-green-400 text-sm flex items-center">
                    +12% from yesterday
                </div>
            </div>
             <div className="glass-panel p-6">
                <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Active Machines</h3>
                <p className="text-3xl font-bold mt-2">8 <span className="text-sm font-normal text-gray-500">/ 10</span></p>
                 <div className="mt-4 text-yellow-400 text-sm flex items-center">
                    2 Maintenance
                </div>
            </div>
             <div className="glass-panel p-6">
                <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Pending Orders</h3>
                <p className="text-3xl font-bold mt-2">45</p>
                 <div className="mt-4 text-indigo-400 text-sm flex items-center">
                    View Details →
                </div>
            </div>
        </div>

        <div className="glass-panel p-6 h-96 flex items-center justify-center text-gray-500 border-dashed border-2 border-gray-700">
            Chart Placeholder (Production Trends)
        </div>
      </main>
    </div>
  );
}
