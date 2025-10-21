import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(formData);

    if (result.success) {
      toast.success("¡Bienvenido de vuelta!");
      navigate("/dashboard");
    } else {
      setError(result.error);
      toast.error("❌ " + result.error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tl from-green-300 to-white flex items-center justify-center p-4">
        <div className="absolute top-6 left-6 flex items-center gap-3">
        <img 
          src="/SIn fondo.png" 
          alt="ZenTasks Logo" 
          className="w-12 h-12"
        />
        <span className="text-2xl font-bold text-green-800">
          ZenTasks
        </span>
      </div>
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                ¡De nuevo en ZenTasks!
            </h2>

            {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
            </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Correo Electrónico
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="random@email.com"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="shh..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 hover:bg-green-400 text-white font-bold py-3 px-4 rounded-lg transition duration-300 disabled:opacity-50"
          >
            {loading ? 'Cargando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          ¿Sin cuenta...? ¿Qué esperas? ➡️ {' '}
          <Link to="/register" className="text-blue-500 hover:text-blue-600 font-semibold">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;