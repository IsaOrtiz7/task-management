import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../services/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    dueDate: '',
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await tasksAPI.getAll();
      setTasks(response.data);
    } catch (error) {
      console.error("Error al obtener tareas:", error);
      toast.error("❌ Error al cargar las tareas");
    } finally {
      setLoading(false);
    }
  };

  const getBackgroundGradient = (filter) => {
  switch (filter) {
    case 'pending':
      return 'bg-gradient-to-t from-red-200 to-white';
    case 'in-progress':
      return 'bg-gradient-to-t from-orange-200 to-white';
    case 'completed':
      return 'bg-gradient-to-t from-green-200 to-white';
    default: // 'all'
      return 'bg-gradient-to-t from-indigo-300 to-white';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTask) {
        await tasksAPI.update(editingTask._id, formData);
        toast.success("Tarea actualizada exitosamente");
      } else {
        await tasksAPI.create(formData);
        toast.success("Tarea creada exitosamente");
      }

      fetchTasks();
      setShowModal(false);
      setEditingTask(null);
      setFormData({
        title: "",
        description: "",
        status: "pending",
        dueDate: "",
      });
    } catch (error) {
      console.error("Error al guardar tarea:", error);
      toast.error("❌ Error al guardar la tarea");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);

    let dueDateValue = "";
    if (task.dueDate) {
      const date = new Date(task.dueDate);
      const offset = date.getTimezoneOffset();
      const adjustedDate = new Date(date.getTime() + offset * 60 * 1000);
      dueDateValue = adjustedDate.toISOString().split("T")[0];
    }

    setFormData({
      title: task.title,
      description: task.description || "",
      status: task.status,
      dueDate: dueDateValue,
    });
    setShowModal(true);
  };
  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar esta tarea?")) {
      try {
        await tasksAPI.delete(id);
        toast.success("🗑️ Tarea eliminada");
        fetchTasks();
      } catch (error) {
        console.error("Error al eliminar tarea:", error);
        toast.error("❌ Error al eliminar la tarea");
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Completadas';
      case 'in-progress':
        return 'En Progreso';
      default:
        return 'Pendientes';
    }
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(dueDate);
    const offset = due.getTimezoneOffset();
    const adjustedDue = new Date(due.getTime() + offset * 60 * 1000);
    adjustedDue.setHours(0, 0, 0, 0);

    return adjustedDue < today;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const offset = date.getTimezoneOffset();
    const adjustedDate = new Date(date.getTime() + offset * 60 * 1000);
    return adjustedDate.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${getBackgroundGradient(
        filter
      )}`}
    >
      {/* Header */}
      <header className="bg-white shadow rounded-b-[50px]">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/SIn fondo.png"
                alt="ZenTasks Logo"
                className="w-12 h-12"
              />
              <span className="text-2xl font-bold text-green-800">
                ZenTasks
              </span>
            </div>
            <p className="text-sm italic font-semibold text-gray-800">
              Bienvenido de vuelta, {user?.name}
            </p>
          </div>
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition duration-300"
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Actions Bar */}
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg transition-colors duration-500 ${
                filter === "all"
                  ? "bg-indigo-500 text-white font-semibold"
                  : "bg-white text-gray-700 font-semibold hover:bg-indigo-50"
              }`}
            >
              Todas ({tasks.length})
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`px-4 py-2 rounded-lg transition-colors duration-500 ${
                filter === "pending"
                  ? "bg-red-500 text-white font-semibold"
                  : "bg-white text-gray-700 font-semibold hover:bg-red-50"
              }`}
            >
              Pendientes
            </button>
            <button
              onClick={() => setFilter("in-progress")}
              className={`px-4 py-2 rounded-lg transition-colors duration-500 ${
                filter === "in-progress"
                  ? "bg-orange-500 text-white font-semibold"
                  : "bg-white text-gray-700 font-semibold hover:bg-orange-50"
              }`}
            >
              En Progreso
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-4 py-2 rounded-lg transition-colors duration-500 ${
                filter === "completed"
                  ? "bg-green-500 text-white font-semibold"
                  : "bg-white text-gray-700 font-semibold hover:bg-green-50"
              }`}
            >
              Completadas
            </button>
          </div>

          <button
            onClick={() => {
              setEditingTask(null);
              setFormData({
                title: "",
                description: "",
                status: "pending",
                dueDate: "",
              });
              setShowModal(true);
            }}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition duration-300 font-semibold"
          >
            + Nueva Tarea
          </button>
        </div>

        {/* Tasks Grid */}
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {filter === "all"
                ? "No tienes tareas aún. ¡Crea una nueva!"
                : `No hay tareas ${getStatusLabel(filter).toLowerCase()}`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <div
                key={task._id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {task.title}
                  </h3>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded border ${getStatusColor(
                      task.status
                    )}`}
                  >
                    {getStatusLabel(task.status)}
                  </span>
                </div>

                {task.description && (
                  <p className="text-gray-600 text-sm mb-4">
                    {task.description}
                  </p>
                )}

                {task.dueDate && (
                  <div className="mb-4">
                    {isOverdue(task.dueDate) && task.status !== "completed" ? (
                      <div className="flex items-center gap-2 bg-red-100 border border-red-300 rounded-lg px-3 py-2">
                        <span className="text-red-600 text-lg">⚠️</span>
                        <div>
                          <p className="text-xs font-semibold text-red-700">
                            ¡VENCIDA!
                          </p>
                          <p className="text-xs text-red-600">
                            {formatDate(task.dueDate)}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <span>📅</span>
                        <span>
                          Vence: {formatDate(task.dueDate)}
                        </span>
                      </p>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(task)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded text-sm transition"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-sm transition"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              {editingTask ? "Editar Tarea" : "Nueva Tarea"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Título *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Descripción
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Estado *
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="pending">Pendiente</option>
                  <option value="in-progress">En Progreso</option>
                  <option value="completed">Completada</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Fecha de Vencimiento
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition"
                >
                  {editingTask ? "Actualizar" : "Crear"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingTask(null);
                  }}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;