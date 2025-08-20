import { useState, useEffect } from 'react';
import useStore from '../store/index.js';
import Modal from './Modal.jsx';
import Toast from './Toast.jsx';

const Tasks = () => {
  const { tasks, clients, loadFromLocalStorage, updateTask, deleteTask } = useStore();
  const [view, setView] = useState('list');
  const [editTask, setEditTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  const tasksByDate = tasks.reduce((acc, task) => {
    const date = task.dueDate.split('T')[0];
    acc[date] = acc[date] || [];
    acc[date].push(task);
    return acc;
  }, {});

  const handleUpdateTask = (e) => {
    e.preventDefault();
    if (editTask) {
      updateTask(editTask.id, { ...editTask });
      setEditTask(null);
      setIsModalOpen(false);
      setShowToast(true);
    }
  };

  const handleDeleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
      setShowToast(true);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tasks</h1>
      <div className="mb-4">
        <button
          onClick={() => setView('list')}
          className={`mr-2 px-4 py-2 rounded ${view === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          List View
        </button>
        <button
          onClick={() => setView('calendar')}
          className={`px-4 py-2 rounded ${view === 'calendar' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Calendar View
        </button>
      </div>
      {view === 'list' ? (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Title</th>
              <th className="p-2 text-left">Client</th>
              <th className="p-2 text-left">Due Date</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task.id} className="border-b">
                <td className="p-2">{task.title}</td>
                <td className="p-2">{clients.find(c => c.id === task.clientId)?.name || 'N/A'}</td>
                <td className="p-2">{task.dueDate}</td>
                <td className="p-2">
                  <button
                    onClick={() => { setEditTask(task); setIsModalOpen(true); }}
                    className="text-blue-500 hover:underline mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="grid gap-4">
          {Object.entries(tasksByDate).map(([date, tasks]) => (
            <div key={date} className="border rounded p-4">
              <h3 className="font-bold">{date}</h3>
              {tasks.map(task => (
                <div key={task.id} className="p-2 bg-gray-50 rounded mt-2 flex justify-between">
                  <div>
                    <p>{task.title}</p>
                    <p className="text-sm text-gray-500">
                      {clients.find(c => c.id === task.clientId)?.name || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={() => { setEditTask(task); setIsModalOpen(true); }}
                      className="text-blue-500 hover:underline mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditTask(null); }}>
        <h2 className="text-xl font-bold mb-4">Edit Task</h2>
        <form onSubmit={handleUpdateTask} className="space-y-4">
          <input
            type="text"
            placeholder="Task Title"
            className="w-full p-2 border rounded"
            value={editTask ? editTask.title : ''}
            onChange={(e) => setEditTask({ ...editTask, title: e.target.value })}
            required
          />
          <input
            type="date"
            className="w-full p-2 border rounded"
            value={editTask ? editTask.dueDate : ''}
            onChange={(e) => setEditTask({ ...editTask, dueDate: e.target.value })}
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Update Task
          </button>
        </form>
      </Modal>
      <Toast message="Task updated successfully!" show={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
};

export default Tasks;