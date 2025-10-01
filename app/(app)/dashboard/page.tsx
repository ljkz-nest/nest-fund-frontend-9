
'use client';
import ChartCard from '@/components/ChartCard';
import KPI from '@/components/KPI';

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-0 lg:px-0 space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPI label="Portfolio Value" value={12450.75} trend={2.5} />
        <KPI label="Total Invested" value={10000} suffix="Across 5 properties" />
        <KPI label="Estimated Annual Return" value={9.8} isPercent />
        <KPI label="Lifetime Earnings" value={2450.75} suffix="Principal + Interest" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard kind="line" title="Portfolio Performance" />
        </div>
        <ChartCard kind="doughnut" title="Portfolio Allocation" />
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="font-semibold text-lg mb-4">My Active Investments</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-semibold text-gray-500 bg-gray-50 uppercase">
                <th className="p-3">Property</th>
                <th className="p-3">My Investment</th>
                <th className="p-3">Est. APR</th>
                <th className="p-3">Status</th>
                <th className="p-3">Next Payment</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="p-3 font-semibold">Nairobi, Kenya</td>
                <td className="p-3">$2,500.00</td>
                <td className="p-3">9.5%</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full">
                    On-time
                  </span>
                </td>
                <td className="p-3">Oct 1, 2025</td>
                <td className="p-3">
                  <button className="text-teal-600 hover:underline">Details</button>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Ho Chi Minh, Vietnam</td>
                <td className="p-3">$3,000.00</td>
                <td className="p-3">8.2%</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full">
                    On-time
                  </span>
                </td>
                <td className="p-3">Oct 5, 2025</td>
                <td className="p-3">
                  <button className="text-teal-600 hover:underline">Details</button>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Medellín, Colombia</td>
                <td className="p-3">$1,500.00</td>
                <td className="p-3">10.1%</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-200 rounded-full">
                    Grace Period
                  </span>
                </td>
                <td className="p-3">Sep 28, 2025</td>
                <td className="p-3">
                  <button className="text-teal-600 hover:underline">Details</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
