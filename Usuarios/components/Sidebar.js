function Sidebar({ isOpen, userRole }) {
  try {
    const [activeMenu, setActiveMenu] = React.useState('dashboard');

    const menuItems = [
      { id: 'dashboard', label: 'Inicio', icon: 'home', link: 'dashboard.html' },
      { id: 'users', label: 'Usuarios', icon: 'users', link: 'users.html', roles: ['superuser', 'admin'] },
      { id: 'settings', label: 'Configuración', icon: 'settings', link: '#' }
    ];

    const filteredMenu = menuItems.filter(item => 
      !item.roles || item.roles.includes(userRole)
    );

    return (
      <div 
        className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 transition-all duration-300 z-30 ${
          isOpen ? 'w-[var(--sidebar-width)]' : 'w-0'
        } overflow-hidden`}
        data-name="sidebar" 
        data-file="components/Sidebar.js"
      >
        <nav className="p-4 space-y-2">
          {filteredMenu.map(item => (
            <a
              key={item.id}
              href={item.link}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === item.id
                  ? 'bg-[var(--secondary-color)] text-[var(--primary-color)]'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveMenu(item.id)}
            >
              <div className={`icon-${item.icon} text-xl`}></div>
              <span className="font-medium">{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}