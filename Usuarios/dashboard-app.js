const ChartJS = window.Chart;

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
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Algo salió mal</h1>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Recargar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function DashboardApp() {
  try {
    const [sidebarOpen, setSidebarOpen] = React.useState(true);
    const [currentUser, setCurrentUser] = React.useState(null);

    React.useEffect(() => {
      const user = getCurrentUser();
      if (!user) {
        window.location.href = 'index.html';
        return;
      }
      setCurrentUser(user);
    }, []);

    if (!currentUser) return null;

    return (
      <div className="min-h-screen" data-name="dashboard-app" data-file="dashboard-app.js">
        <Topbar user={currentUser} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} userRole={currentUser.role} />
          
          <main className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? 'ml-[var(--sidebar-width)]' : 'ml-0'}`}>
            <div className="max-w-7xl mx-auto">
              <h1 className="text-2xl font-bold text-[var(--text-dark)] mb-6">Dashboard</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <StatsCard title="Usuarios Activos" value="1,234" icon="users" color="blue" trend="+12%" />
                <StatsCard title="Ingresos" value="$45,678" icon="dollar-sign" color="green" trend="+8%" />
                <StatsCard title="Proyectos" value="89" icon="briefcase" color="purple" trend="+5%" />
                <StatsCard title="Tareas" value="342" icon="check-circle" color="orange" trend="-3%" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="Ventas Mensuales" type="bar" />
                <ChartCard title="Crecimiento de Usuarios" type="line" />
                <ChartCard title="Distribución por Categoría" type="doughnut" />
                <ChartCard title="Rendimiento Semanal" type="line" />
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DashboardApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <DashboardApp />
  </ErrorBoundary>
);