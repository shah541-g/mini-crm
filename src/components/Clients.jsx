import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Modal from './Modal';
import Toast from './Toast';
import useStore from '../store/index.js';

const Clients = () => {
  const { clients, addClient, updateClient, deleteClient, loadFromLocalStorage } = useStore();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClient, setNewClient] = useState({ name: '', email: '', phone: '' });
  const [editClient, setEditClient] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [actionType, setActionType] = useState('add'); 

  useEffect(() => {
    loadFromLocalStorage();
  }, []);

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddClient = (e) => {
    e.preventDefault();
    addClient(newClient);
    setNewClient({ name: '', email: '', phone: '' });
    setIsModalOpen(false);
    setActionType('add');
    setShowToast(true);
  };

  const handleUpdateClient = (e) => {
    e.preventDefault();
    if (editClient) {
      updateClient(editClient.id, { ...editClient });
      setEditClient(null);
      setIsModalOpen(false);
      setActionType('update');
      setShowToast(true);
    }
  };

  const handleDeleteClient = (id) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      deleteClient(id);
      setActionType('delete'); 
      setShowToast(true);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Clients</h1>
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search clients..."
          className="p-2 border rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={() => { setIsModalOpen(true); setEditClient(null); }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Client
        </button>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Email</th>
            <th className="p-2 text-left">Phone</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredClients.map(client => (
            <tr key={client.id} className="border-b">
              <td className="p-2">
                <Link to={`/clients/${client.id}`} className="text-blue-500 hover:underline">
                  {client.name}
                </Link>
              </td>
              <td className="p-2">{client.email}</td>
              <td className="p-2">{client.phone}</td>
              <td className="p-2">
                <button
                  onClick={() => { setEditClient(client); setIsModalOpen(true); }}
                  className="text-blue-500 hover:underline mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteClient(client.id)}
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditClient(null); }}>
        <h2 className="text-xl font-bold mb-4">{editClient ? 'Edit Client' : 'Add New Client'}</h2>
        <form onSubmit={editClient ? handleUpdateClient : handleAddClient} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-2 border rounded"
            value={editClient ? editClient.name : newClient.name}
            onChange={(e) => editClient ? setEditClient({ ...editClient, name: e.target.value }) : setNewClient({ ...newClient, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={editClient ? editClient.email : newClient.email}
            onChange={(e) => editClient ? setEditClient({ ...editClient, email: e.target.value }) : setNewClient({ ...newClient, email: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Phone"
            className="w-full p-2 border rounded"
            value={editClient ? editClient.phone : newClient.phone}
            onChange={(e) => editClient ? setEditClient({ ...editClient, phone: e.target.value }) : setNewClient({ ...newClient, phone: e.target.value })}
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            {editClient ? 'Update Client' : 'Save Client'}
          </button>
        </form>
      </Modal>
      <Toast message={
        actionType === 'delete' ? 'Client deleted successfully!' :
        editClient ? 'Client updated successfully!' : 'Client added successfully!'
      } show={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
};

export default Clients;