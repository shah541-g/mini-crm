import { create } from 'zustand';

const useStore = create((set) => ({
  clients: [],
  leads: [],
  tasks: [],
  notes: [],
  addClient: (client) => set((state) => ({
    clients: [...state.clients, { id: Date.now(), ...client, tags: [] }]
  })),
  updateClient: (id, updates) => set((state) => ({
    clients: state.clients.map((c) => c.id === id ? { ...c, ...updates } : c)
  })),
  deleteClient: (id) => set((state) => ({
    clients: state.clients.filter((c) => c.id !== id),
    tasks: state.tasks.filter((t) => t.clientId !== id),
    notes: state.notes.filter((n) => n.clientId !== id)
  })),
  addLead: (lead) => set((state) => ({
    leads: [...state.leads, { id: Date.now(), ...lead }]
  })),
  updateLead: (id, updates) => set((state) => ({
    leads: state.leads.map((l) => l.id === id ? { ...l, ...updates } : l)
  })),
  deleteLead: (id) => set((state) => ({
    leads: state.leads.filter((l) => l.id !== id)
  })),
  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, { id: Date.now(), ...task }]
  })),
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map((t) => t.id === id ? { ...t, ...updates } : t)
  })),
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter((t) => t.id !== id)
  })),
  addNote: (note) => set((state) => ({
    notes: [...state.notes, { id: Date.now(), ...note }]
  })),
  updateNote: (id, updates) => set((state) => ({
    notes: state.notes.map((n) => n.id === id ? { ...n, ...updates } : n)
  })),
  deleteNote: (id) => set((state) => ({
    notes: state.notes.filter((n) => n.id !== id)
  })),
  loadFromLocalStorage: () => {
    const clients = JSON.parse(localStorage.getItem('clients') || '[]');
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const notes = JSON.parse(localStorage.getItem('notes') || '[]');
    set({ clients, leads, tasks, notes });
  }
}));

useStore.subscribe((state) => {
  localStorage.setItem('clients', JSON.stringify(state.clients));
  localStorage.setItem('leads', JSON.stringify(state.leads));
  localStorage.setItem('tasks', JSON.stringify(state.tasks));
  localStorage.setItem('notes', JSON.stringify(state.notes));
});

export default useStore;