class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo salió mal</h1>
            <p className="text-gray-600 mb-4">Lo sentimos, ocurrió un error inesperado.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [alert, setAlert] = React.useState(null);
    const [loading, setLoading] = React.useState(false);

    const handleLogin = async (e) => {
      e.preventDefault();
      setLoading(true);
      
      const result = await loginUser(email, password);
      
      if (result.success) {
        setAlert({ type: 'success', message: '¡Inicio de sesión exitoso!' });
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1000);
      } else {
        setAlert({ type: 'error', message: result.message });
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center p-4" data-name="app" data-file="app.js">
        {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
        
        <div className="glass-effect rounded-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[var(--primary-color)] rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="icon-shield-check text-3xl text-white"></div>
            </div>
            <h1 className="text-3xl font-bold text-[var(--text-dark)] mb-2">Bienvenido</h1>
            <p className="text-[var(--text-light)]">Inicia sesión en tu cuenta</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="tu@correo.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-white bg-opacity-50 rounded-lg">
            <p className="text-xs font-semibold text-[var(--text-dark)] mb-2">Usuarios de Prueba:</p>
            <div className="text-xs space-y-1 text-[var(--text-light)]">
              <p><strong>Superusuario:</strong> super@admin.com / super123</p>
              <p><strong>Superusuario:</strong> super2@admin.com / super123</p>
              <p><strong>Admin:</strong> admin@company.com / admin123</p>
              <p><strong>Admin:</strong> admin2@company.com / admin123</p>
              <p><strong>Usuario:</strong> user@company.com / user123</p>
              <p><strong>Usuario:</strong> user2@company.com / user123</p>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);