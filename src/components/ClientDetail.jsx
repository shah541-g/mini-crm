import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Modal from './Modal';
import Toast from './Toast';
import useStore from '../store/index.js';

const ClientDetail = () => {
  const { id } = useParams();
  const { clients, addTask, addNote, tasks, notes, updateTask, deleteTask, updateNote, deleteNote } = useStore();
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', dueDate: '' });
  const [editTask, setEditTask] = useState(null);
  const [newNote, setNewNote] = useState('');
  const [editNote, setEditNote] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const client = clients.find(c => c.id === parseInt(id));

  if (!client) return <div>Client not found</div>;

  const handleAddTask = (e) => {
    e.preventDefault();
    addTask({ ...newTask, clientId: client.id, createdAt: new Date().toISOString() });
    setNewTask({ title: '', dueDate: '' });
    setIsTaskModalOpen(false);
    setShowToast(true);
  };

  const handleUpdateTask = (e) => {
    e.preventDefault();
    if (editTask) {
      updateTask(editTask.id, { ...editTask });
      setEditTask(null);
      setIsTaskModalOpen(false);
      setShowToast(true);
    }
  };

  const handleDeleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
      setShowToast(true);
    }
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    addNote({ content: newNote, clientId: client.id, createdAt: new Date().toISOString() });
    setNewNote('');
    setIsNoteModalOpen(false);
    setShowToast(true);
  };

  const handleUpdateNote = (e) => {
    e.preventDefault();
    if (editNote) {
      updateNote(editNote.id, { ...editNote });
      setEditNote(null);
      setIsNoteModalOpen(false);
      setShowToast(true);
    }
  };

  const handleDeleteNote = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(id);
      setShowToast(true);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{client.name}</h1>
      <div className="mb-4">
        <p>Email: {client.email}</p>
        <p>Phone: {client.phone}</p>
        <p>Tags: {(client.tags || []).join(', ') || 'None'}</p>
      </div>
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => { setIsTaskModalOpen(true); setEditTask(null); }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Task
        </button>
        <button
          onClick={() => { setIsNoteModalOpen(true); setEditNote(null); }}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Add Note
        </button>
      </div>
      <h2 className="text-xl font-bold mb-2">Tasks</h2>
      <div className="grid gap-4">
        {tasks.filter(t => t.clientId === client.id).map(task => (
          <div key={task.id} className="p-4 border rounded flex justify-between">
            <div>
              <p>{task.title}</p>
              <p>Due: {task.dueDate}</p>
            </div>
            <div>
              <button
                onClick={() => { setEditTask(task); setIsTaskModalOpen(true); }}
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
      <h2 className="text-xl font-bold my-2">Notes</h2>
      <div className="grid gap-4">
        {notes.filter(n => n.clientId === client.id).map(note => (
          <div key={note.id} className="p-4 border rounded bg-yellow-100 flex justify-between">
            <div>
              <p>{note.content}</p>
              <p className="text-sm text-gray-500">{new Date(note.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <button
                onClick={() => { setEditNote(note); setIsNoteModalOpen(true); }}
                className="text-blue-500 hover:underline mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteNote(note.id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <Modal isOpen={isTaskModalOpen} onClose={() => { setIsTaskModalOpen(false); setEditTask(null); }}>
        <h2 className="text-xl font-bold mb-4">{editTask ? 'Edit Task' : 'Add Task'}</h2>
        <form onSubmit={editTask ? handleUpdateTask : handleAddTask} className="space-y-4">
          <input
            type="text"
            placeholder="Task Title"
            className="w-full p-2 border rounded"
            value={editTask ? editTask.title : newTask.title}
            onChange={(e) => editTask ? setEditTask({ ...editTask, title: e.target.value }) : setNewTask({ ...newTask, title: e.target.value })}
            required
          />
          <input
            type="date"
            className="w-full p-2 border rounded"
            value={editTask ? editTask.dueDate : newTask.dueDate}
            onChange={(e) => editTask ? setEditTask({ ...editTask, dueDate: e.target.value }) : setNewTask({ ...newTask, dueDate: e.target.value })}
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            {editTask ? 'Update Task' : 'Save Task'}
          </button>
        </form>
      </Modal>
      <Modal isOpen={isNoteModalOpen} onClose={() => { setIsNoteModalOpen(false); setEditNote(null); }}>
        <h2 className="text-xl font-bold mb-4">{editNote ? 'Edit Note' : 'Add Note'}</h2>
        <form onSubmit={editNote ? handleUpdateNote : handleAddNote} className="space-y-4">
          <textarea
            placeholder="Note content"
            className="w-full p-2 border rounded"
            value={editNote ? editNote.content : newNote}
            onChange={(e) => editNote ? setEditNote({ ...editNote, content: e.target.value }) : setNewNote(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            {editNote ? 'Update Note' : 'Save Note'}
          </button>
        </form>
      </Modal>
      <Toast message={editTask || editNote ? 'Item updated successfully!' : 'Item added successfully!'} show={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
};

export default ClientDetail;