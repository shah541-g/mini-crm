import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import Modal from './Modal';
import Toast from './Toast';
import useStore from '../store/index.js';

const Leads = () => {
  const { leads, updateLead, addLead, deleteLead, loadFromLocalStorage } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', email: '', company: '', stage: 'New' });
  const [editLead, setEditLead] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const stages = ['New', 'Contacted', 'Proposal', 'Won'];

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  const handleAddLead = (e) => {
    e.preventDefault();
    addLead(newLead);
    setNewLead({ name: '', email: '', company: '', stage: 'New' });
    setIsModalOpen(false);
    setShowToast(true);
  };

  const handleUpdateLead = (e) => {
    e.preventDefault();
    if (editLead) {
      updateLead(editLead.id, { ...editLead });
      setEditLead(null);
      setIsModalOpen(false);
      setShowToast(true);
    }
  };

  const handleDeleteLead = (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      deleteLead(id);
      setShowToast(true);
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const lead = leads.find(l => l.id === parseInt(result.draggableId));
    updateLead(lead.id, { stage: result.destination.droppableId });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Leads</h1>
      <button
        onClick={() => { setIsModalOpen(true); setEditLead(null); }}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
      >
        Add Lead
      </button>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stages.map(stage => (
            <div key={stage} className="bg-gray-100 p-4 rounded">
              <h2 className="text-lg font-bold mb-2">{stage}</h2>
              <Droppable droppableId={stage}>
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="min-h-[200px]">
                    {leads
                      .filter(lead => lead.stage === stage)
                      .map((lead, index) => (
                        <Draggable key={lead.id} draggableId={String(lead.id)} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="p-4 bg-white rounded shadow mb-2 flex justify-between"
                            >
                              <div>
                                <p>{lead.name}</p>
                                <p className="text-sm text-gray-500">{lead.company}</p>
                              </div>
                              <div>
                                <button
                                  onClick={() => { setEditLead(lead); setIsModalOpen(true); }}
                                  className="text-blue-500 hover:underline mr-2"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteLead(lead.id)}
                                  className="text-red-500 hover:underline"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditLead(null); }}>
        <h2 className="text-xl font-bold mb-4">{editLead ? 'Edit Lead' : 'Add New Lead'}</h2>
        <form onSubmit={editLead ? handleUpdateLead : handleAddLead} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-2 border rounded"
            value={editLead ? editLead.name : newLead.name}
            onChange={(e) => editLead ? setEditLead({ ...editLead, name: e.target.value }) : setNewLead({ ...newLead, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={editLead ? editLead.email : newLead.email}
            onChange={(e) => editLead ? setEditLead({ ...editLead, email: e.target.value }) : setNewLead({ ...newLead, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Company"
            className="w-full p-2 border rounded"
            value={editLead ? editLead.company : newLead.company}
            onChange={(e) => editLead ? setEditLead({ ...editLead, company: e.target.value }) : setNewLead({ ...newLead, company: e.target.value })}
          />
          <select
            className="w-full p-2 border rounded"
            value={editLead ? editLead.stage : newLead.stage}
            onChange={(e) => editLead ? setEditLead({ ...editLead, stage: e.target.value }) : setNewLead({ ...newLead, stage: e.target.value })}
          >
            {stages.map(stage => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            {editLead ? 'Update Lead' : 'Save Lead'}
          </button>
        </form>
      </Modal>
      <Toast message={editLead ? 'Lead updated successfully!' : 'Lead added successfully!'} show={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
};

export default Leads;