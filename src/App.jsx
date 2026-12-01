import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Package, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  TrendingUp,
  Filter,
  MoreVertical
} from 'lucide-react';

const INITIAL_ORDERS = [
  { id: 'ORD-001', customer: 'Jean Dupont', product: 'MacBook Pro M2', amount: 2499, status: 'livré', date: '2023-10-24' },
  { id: 'ORD-002', customer: 'Marie Curie', product: 'iPhone 15 Pro', amount: 1299, status: 'en attente', date: '2023-10-25' },
  { id: 'ORD-003', customer: 'Alan Turing', product: 'Clavier Mécanique', amount: 150, status: 'annulé', date: '2023-10-23' },
  { id: 'ORD-004', customer: 'Ada Lovelace', product: 'Écran 4K Dell', amount: 550, status: 'livré', date: '2023-10-22' },
  { id: 'ORD-005', customer: 'Thomas Edison', product: 'Casque Sony XM5', amount: 350, status: 'en attente', date: '2023-10-26' },
];

const StatusBadge = ({ status }) => {
  const styles = {
    'livré': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'en attente': 'bg-amber-100 text-amber-700 border-amber-200',
    'annulé': 'bg-rose-100 text-rose-700 border-rose-200'
  };
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default function App() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('tous');

  const stats = useMemo(() => {
    const total = orders.length;
    const delivered = orders.filter(o => o.status === 'livré').length;
    const pending = orders.filter(o => o.status === 'en attente').length;
    const revenue = orders.reduce((acc, curr) => acc + curr.amount, 0);
    return { total, delivered, pending, revenue };
  }, [orders]);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'tous' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Suivi des Commandes</h1>
          <p className="text-slate-500">Gérez et suivez vos transactions clients en temps réel.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-200">
          <Plus size={20} />
          <span>Nouvelle Commande</span>
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Commandes" value={stats.total} icon={<Package className="text-indigo-600" />} color="bg-indigo-50" />
        <StatCard title="Livrées" value={stats.delivered} icon={<CheckCircle2 className="text-emerald-600" />} color="bg-emerald-50" />
        <StatCard title="En Attente" value={stats.pending} icon={<Clock className="text-amber-600" />} color="bg-amber-50" />
        <StatCard title="Chiffre d'Affaires" value={`${stats.revenue.toLocaleString()} €`} icon={<TrendingUp className="text-blue-600" />} color="bg-blue-50" />
      </div>

      {/* Filters & Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher un client ou un ID..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-slate-400" />
            <select 
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="tous">Tous les statuts</option>
              <option value="livré">Livrées</option>
              <option value="en attente">En attente</option>
              <option value="annulé">Annulées</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">ID Commande</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Client</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Produit</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Montant</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 font-medium text-indigo-600">{order.id}</td>
                  <td className="px-6 py-4 text-slate-700">{order.customer}</td>
                  <td className="px-6 py-4 text-slate-600">{order.product}</td>
                  <td className="px-6 py-4 font-semibold">{order.amount} €</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:bg-slate-200 rounded-md transition-colors">
                      <MoreVertical size={18} className="text-slate-400" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-400">
                    Aucune commande trouvée pour cette recherche.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${color}`}>
          {icon}
        </div>
      </div>
      <p className="text-slate-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
    </div>
  );
}