function Topbar({ user, onToggleSidebar }) {
  try {
    const [showProfileMenu, setShowProfileMenu] = React.useState(false);

    const handleLogout = () => {
      logoutUser();
      window.location.href = 'index.html';
    };

    return (
      <div 
        className="bg-white border-b border-gray-200 px-6 py-4 fixed top-0 left-0 right-0 z-40"
        data-name="topbar" 
        data-file="components/Topbar.js"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onToggleSidebar} className="text-gray-600 hover:text-[var(--primary-color)]">
              <div className="icon-menu text-xl"></div>
            </button>
            <h2 className="text-xl font-bold text-[var(--primary-color)]">Sistema de Gestión</h2>
          </div>

          <div className="flex items-center gap-6">
            <a href="dashboard.html" className="text-gray-600 hover:text-[var(--primary-color)] font-medium">
              Inicio
            </a>
            
            <button className="relative text-gray-600 hover:text-[var(--primary-color)]">
              <div className="icon-bell text-xl"></div>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
            </button>

            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 hover:opacity-80"
              >
                <img 
                  src="https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff" 
                  alt={user.name}
                  className="w-10 h-10 rounded-full"
                />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50">
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Topbar component error:', error);
    return null;
  }
}