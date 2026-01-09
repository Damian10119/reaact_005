import { useState, useEffect } from 'react';

function ReminderForm({ reminder, onSubmit, onCancel }) {
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    due_at: '',
    priority: 'MEDIUM',
    status: 'PENDING'
  });


  const [errors, setErrors] = useState({});
  
 
  const [isSubmitting, setIsSubmitting] = useState(false);

  
  useEffect(() => {
    if (reminder) {
      setFormData({
        title: reminder.title || '',
        description: reminder.description || '',
        due_at: reminder.due_at ? reminder.due_at.slice(0, 16) : '',
        priority: reminder.priority || 'MEDIUM',
        status: reminder.status || 'PENDING'
      });
    }
  }, [reminder]);

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  
  const validate = () => {
    const newErrors = {};
    
    
    if (!formData.title.trim()) {
      newErrors.title = 'El título es requerido';
    } else if (formData.title.length < 3) {
      newErrors.title = 'El título debe tener al menos 3 caracteres';
    } else if (formData.title.length > 80) {
      newErrors.title = 'El título no puede exceder 80 caracteres';
    }
    
    
    if (formData.description && formData.description.length > 300) {
      newErrors.description = 'La descripción no puede exceder 300 caracteres';
    }
    
    
    if (!formData.due_at) {
      newErrors.due_at = 'La fecha de vencimiento es requerida';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      
      const dataToSend = {
        ...formData,
        due_at: new Date(formData.due_at).toISOString()
      };
      
      await onSubmit(dataToSend);
    } catch (error) {
      console.error('Error al enviar:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {reminder ? 'Actualizar Recordatorio' : 'Crear Recordatorio'}
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Título */}
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Título *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Ej: Reunión con el equipo"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              <div className="flex justify-between mt-1">
                <span className="text-sm text-red-600">{errors.title}</span>
                <span className="text-sm text-gray-500">{formData.title.length}/80</span>
              </div>
            </div>

            {/* Descripción */}
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Descripción
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                placeholder="Descripción detallada del recordatorio"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                }`}
              ></textarea>
              <div className="flex justify-between mt-1">
                <span className="text-sm text-red-600">{errors.description}</span>
                <span className="text-sm text-gray-500">{formData.description.length}/300</span>
              </div>
            </div>

            {/* Fecha y Hora */}
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Fecha y Hora de Vencimiento *
              </label>
              <input
                type="datetime-local"
                name="due_at"
                value={formData.due_at}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
                  errors.due_at ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.due_at && (
                <span className="text-sm text-red-600">{errors.due_at}</span>
              )}
            </div>

            {/* Prioridad */}
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Prioridad
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="LOW">Baja</option>
                <option value="MEDIUM">Media</option>
                <option value="HIGH">Alta</option>
              </select>
            </div>

            {/* Estado */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Estado
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="PENDING">Pendiente</option>
                <option value="DONE">Completado</option>
                <option value="CANCELED">Cancelado</option>
              </select>
            </div>

            {/* Botones */}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Guardando...' : (reminder ? 'Actualizar Recordatorio' : 'Crear Recordatorio')}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ReminderForm;