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
            <button onClick={() => window.location.reload()} className="btn-primary">Recargar</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function UsersApp() {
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
      <div className="min-h-screen" data-name="users-app" data-file="users-app.js">
        <Topbar user={currentUser} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} userRole={currentUser.role} />
          
          <main className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? 'ml-[var(--sidebar-width)]' : 'ml-0'}`}>
            <div className="max-w-7xl mx-auto">
              <h1 className="text-2xl font-bold text-[var(--text-dark)] mb-6">Gestión de Usuarios</h1>
              <UserTable />
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UsersApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <UsersApp />
  </ErrorBoundary>
);