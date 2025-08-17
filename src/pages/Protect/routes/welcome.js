import { FiShoppingCart, FiUsers, FiBox, FiDollarSign, FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigation = useNavigate();
  return (
    <div className="min-h-full bg-gray-50 p-6">
      {/* Header */}
      <header className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">📊 Admin Dashboard</h1>
        <button className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-5 py-2 rounded-lg shadow hover:shadow-lg transition">
          ⚙ Settings
        </button>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard color="from-green-400 to-green-600" icon={<FiDollarSign />} title="Total Sales" value="$5,000" change="+10%" />
        <StatCard color="from-blue-400 to-blue-600" icon={<FiShoppingCart />} title="Total Orders" value="500" change="+8%" />
        <StatCard color="from-purple-400 to-purple-600" icon={<FiBox />} title="Products Sold" value="120" change="+2%" />
        <StatCard color="from-pink-400 to-pink-600" icon={<FiUsers />} title="New Customers" value="25" change="+5%" />
      </section>

      {/* Main Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold mb-4">🛒 Recent Orders</h2>
          <table className="w-full text-sm">
            <thead className="border-b text-gray-600">
              <tr>
                <th className="py-2 text-left">Customer</th>
                <th className="py-2 text-left">Status</th>
                <th className="py-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              <OrderRow name="John Doe" avatar="https://i.pravatar.cc/40?img=3" status="Shipped" date="12 Aug" />
              <OrderRow name="Jane Smith" avatar="https://i.pravatar.cc/40?img=5" status="Pending" date="12 Aug" />
              <OrderRow name="Mike Ross" avatar="https://i.pravatar.cc/40?img=8" status="Delivered" date="11 Aug" />
            </tbody>
          </table>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold mb-4">⚠ Low Stock Alerts</h2>
          <ul className="space-y-3">
            <StockItem img="https://via.placeholder.com/40" product="Wireless Mouse" stock="3" />
            <StockItem img="https://via.placeholder.com/40" product="Headphones" stock="5" />
            <StockItem img="https://via.placeholder.com/40" product="Keyboard" stock="2" />
          </ul>
        </div>

        {/* Recent Customers */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold mb-4">👥 Recent Customers</h2>
          <ul className="space-y-3">
            <CustomerItem name="Emily Carter" email="emily@example.com" avatar="https://i.pravatar.cc/40?img=12" />
            <CustomerItem name="Alex Johnson" email="alex@example.com" avatar="https://i.pravatar.cc/40?img=15" />
            <CustomerItem name="Sophia Lee" email="sophia@example.com" avatar="https://i.pravatar.cc/40?img=18" />
          </ul>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold mb-4">⚡ Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <ActionButton color="from-indigo-500 to-indigo-700" Action={()=>{navigation("/add-product")}} icon={<FiPlus />} label="Add Product" />
            <ActionButton color="from-green-500 to-green-700" icon={<FiShoppingCart />} label="View Orders" />
            <ActionButton color="from-orange-500 to-orange-700" icon={<FiBox />} label="Restock Inventory" />
            <ActionButton color="from-pink-500 to-pink-700" icon={<FiDollarSign />} label="Create Discount" />
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Components ---------- */
function StatCard({ icon, title, value, change, color }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-4 hover:shadow-xl transition">
      <div className={`p-3 rounded-full bg-gradient-to-r ${color} text-white text-xl shadow-md`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
        <span className="text-xs text-green-600 font-medium">{change} today</span>
      </div>
    </div>
  );
}

function OrderRow({ name, avatar, status, date }) {
  const statusColors = {
    Shipped: "bg-blue-100 text-blue-600",
    Delivered: "bg-green-100 text-green-600",
    Pending: "bg-yellow-100 text-yellow-600",
  };
  return (
    <tr className="border-b text-gray-700 hover:bg-gray-50 transition">
      <td className="py-3 flex items-center gap-3">
        <img src={avatar} alt={name} className="w-8 h-8 rounded-full" />
        {name}
      </td>
      <td className="py-3">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
          {status}
        </span>
      </td>
      <td className="py-3">{date}</td>
    </tr>
  );
}

function StockItem({ img, product, stock }) {
  return (
    <li className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <img src={img} alt={product} className="w-8 h-8 rounded-lg" />
        <span className="font-medium text-gray-700">{product}</span>
      </div>
      <span className="text-red-500 font-semibold">{stock} left</span>
    </li>
  );
}

function CustomerItem({ name, email, avatar }) {
  return (
    <li className="flex items-center gap-3">
      <img src={avatar} alt={name} className="w-8 h-8 rounded-full" />
      <div>
        <p className="font-medium text-gray-800">{name}</p>
        <p className="text-xs text-gray-500">{email}</p>
      </div>
    </li>
  );
}

function ActionButton({ icon, label, color ,Action }) {
  return (
    <button onClick={Action} className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-r ${color} text-white rounded-xl py-4 shadow-md hover:shadow-lg transition`}>
      <div className="text-xl">{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
