import { useState, useEffect } from 'react';
import { reminderService } from './services/api';
import ReminderForm from './components/ReminderForm';
import Alert from './components/Alert';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);
  const [alert, setAlert] = useState({ type: '', message: '' });
  
  
  const [searchTitle, setSearchTitle] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [hasActiveFilters, setHasActiveFilters] = useState(false);

  
  useEffect(() => {
    loadReminders();
  }, []);

  
  const loadReminders = async () => {
    setLoading(true);
    try {
      const response = await reminderService.getAll();
      setReminders(response.data || []);
      setHasActiveFilters(false);
    } catch (error) {
      showAlert('error', 'Error al cargar los recordatorios');
    } finally {
      setLoading(false);
    }
  };

  
  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => {
      setAlert({ type: '', message: '' });
    }, 5000);
  };

  
  const handleCreate = () => {
    setEditingReminder(null);
    setShowModal(true);
  };

  
  const handleEdit = (reminder) => {
    setEditingReminder(reminder);
    setShowModal(true);
  };

  
  const handleSubmit = async (reminderData) => {
    try {
      if (editingReminder) {
        
        await reminderService.update(editingReminder.id, reminderData);
        showAlert('success', 'Recordatorio actualizado correctamente');
      } else {
        
        await reminderService.create(reminderData);
        showAlert('success', 'Recordatorio creado correctamente');
      }
      setShowModal(false);
      loadReminders();
    } catch (error) {
      showAlert('error', error.response?.data?.message || 'Error al guardar el recordatorio');
    }
  };

  
  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este recordatorio?')) {
      try {
        await reminderService.delete(id);
        showAlert('success', 'Recordatorio eliminado correctamente');
        loadReminders();
      } catch (error) {
        showAlert('error', 'Error al eliminar el recordatorio');
      }
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTitle.trim()) {
      loadReminders();
      return;
    }
    
    setLoading(true);
    try {
      const response = await reminderService.searchByTitle(searchTitle);
      setReminders(response.data || []);
      setHasActiveFilters(true);
    } catch (error) {
      showAlert('error', 'Error al buscar recordatorios');
    } finally {
      setLoading(false);
    }
  };

  
  const handleFilterStatus = async (status) => {
    setFilterStatus(status);
    if (!status) {
      loadReminders();
      return;
    }
    
    setLoading(true);
    try {
      const response = await reminderService.findByStatus(status);
      setReminders(response.data || []);
      setHasActiveFilters(true);
    } catch (error) {
      showAlert('error', 'Error al filtrar por estado');
    } finally {
      setLoading(false);
    }
  };

  
  const handleFilterPriority = async (priority) => {
    setFilterPriority(priority);
    if (!priority) {
      loadReminders();
      return;
    }
    
    setLoading(true);
    try {
      const response = await reminderService.findByPriority(priority);
      setReminders(response.data || []);
      setHasActiveFilters(true);
    } catch (error) {
      showAlert('error', 'Error al filtrar por prioridad');
    } finally {
      setLoading(false);
    }
  };

  
  const handleClearFilters = () => {
    setSearchTitle('');
    setFilterStatus('');
    setFilterPriority('');
    loadReminders();
  };

  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return date.toLocaleDateString('es-ES', options);
  };

  
  const getTemporalStatus = (reminder) => {
    if (reminder.status !== 'PENDING') return null;
    
    const now = new Date();
    const dueDate = new Date(reminder.due_at);
    const diffDays = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">Vencido</span>;
    } else if (diffDays <= 7) {
      return <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">Próximo</span>;
    } else {
      return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">Normal</span>;
    }
  };

  
  const getPriorityBadge = (priority) => {
    const colors = {
      LOW: 'bg-blue-100 text-blue-800',
      MEDIUM: 'bg-yellow-100 text-yellow-800',
      HIGH: 'bg-red-100 text-red-800'
    };
    const labels = {
      LOW: 'Baja',
      MEDIUM: 'Media',
      HIGH: 'Alta'
    };
    return (
      <span className={`px-2 py-1 text-xs rounded-full ${colors[priority]}`}>
        {labels[priority]}
      </span>
    );
  };

  
  const getStatusBadge = (status) => {
    const colors = {
      PENDING: 'bg-gray-100 text-gray-800',
      DONE: 'bg-green-100 text-green-800',
      CANCELED: 'bg-red-100 text-red-800'
    };
    const labels = {
      PENDING: 'Pendiente',
      DONE: 'Completado',
      CANCELED: 'Cancelado'
    };
    return (
      <span className={`px-2 py-1 text-xs rounded-full ${colors[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-indigo-600">Sistema de Recordatorios</h1>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Alerta */}
        <Alert 
          type={alert.type} 
          message={alert.message} 
          onClose={() => setAlert({ type: '', message: '' })}
        />

        {/* Barra de filtros */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Búsqueda */}
            <form onSubmit={handleSearch} className="md:col-span-2 flex gap-2">
              <input
                type="text"
                placeholder="Buscar por título..."
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Buscar
              </button>
            </form>

            {/* Filtro por Estado */}
            <select
              value={filterStatus}
              onChange={(e) => handleFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="">Todos los estados</option>
              <option value="PENDING">Pendiente</option>
              <option value="DONE">Completado</option>
              <option value="CANCELED">Cancelado</option>
            </select>

            {/* Filtro por Prioridad */}
            <select
              value={filterPriority}
              onChange={(e) => handleFilterPriority(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="">Todas las prioridades</option>
              <option value="LOW">Baja</option>
              <option value="MEDIUM">Media</option>
              <option value="HIGH">Alta</option>
            </select>
          </div>

          {/* Botón limpiar filtros */}
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
            >
              × Limpiar filtros
            </button>
          )}
        </div>

        {/* Botón crear */}
        <div className="mb-6">
          <button
            onClick={handleCreate}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium shadow-md"
          >
            + Nuevo Recordatorio
          </button>
        </div>

        {/* Contenido principal */}
        {loading ? (
          <LoadingSpinner />
        ) : reminders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg mb-4">No hay recordatorios todavía</p>
            <button
              onClick={handleCreate}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Crear el primero
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado Temporal</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Título</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descripción</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vencimiento</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prioridad</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {reminders.map((reminder) => (
                  <tr key={reminder.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      {getTemporalStatus(reminder)}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {reminder.title}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {reminder.description || '-'}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(reminder.due_at)}
                    </td>
                    <td className="px-6 py-4">
                      {getPriorityBadge(reminder.priority)}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(reminder.status)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(reminder)}
                          className="text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                          ✎
                        </button>
                        <button
                          onClick={() => handleDelete(reminder.id)}
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white shadow-md mt-12">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-gray-600">
          © 2024 Sistema de Recordatorios
        </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <ReminderForm
          reminder={editingReminder}
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default App;