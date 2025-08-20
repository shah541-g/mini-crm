import { Routes, Route, Link } from 'react-router-dom';
import Clients from './components/Clients';
import ClientDetail from './components/ClientDetail';
import Leads from './components/Leads';
import Tasks from './components/Tasks';

const App = () => {
  return (
    <div className="flex min-h-screen">
      <nav className="w-64 bg-gray-800 text-white p-6">
        <h1 className="text-2xl font-bold mb-6">Mini CRM</h1>
        <ul className="space-y-2">
          <li>
            <Link to="/clients" className="block p-2 hover:bg-gray-700 rounded">Clients</Link>
          </li>
          <li>
            <Link to="/leads" className="block p-2 hover:bg-gray-700 rounded">Leads</Link>
          </li>
          <li>
            <Link to="/tasks" className="block p-2 hover:bg-gray-700 rounded">Tasks</Link>
          </li>
        </ul>
      </nav>
      <div className="flex-1 bg-gray-50">
        <Routes>
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:id" element={<ClientDetail />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/" element={<Clients />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;