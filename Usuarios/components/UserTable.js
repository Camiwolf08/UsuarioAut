function UserTable() {
  try {
    const [users, setUsers] = React.useState([]);
    const [currentUser, setCurrentUser] = React.useState(null);

    React.useEffect(() => {
      const user = getCurrentUser();
      setCurrentUser(user);
      
      if (user && (user.role === 'superuser' || user.role === 'admin')) {
        setUsers(getAllUsers());
      }
    }, []);

    const getRoleBadge = (role) => {
      const roleStyles = {
        superuser: 'bg-purple-100 text-purple-800',
        admin: 'bg-blue-100 text-blue-800',
        user: 'bg-green-100 text-green-800'
      };
      
      const roleNames = {
        superuser: 'Superusuario',
        admin: 'Administrador',
        user: 'Usuario'
      };

      return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${roleStyles[role]}`}>
          {roleNames[role]}
        </span>
      );
    };

    if (!currentUser || (currentUser.role !== 'superuser' && currentUser.role !== 'admin')) {
      return (
        <div className="card text-center py-8">
          <p className="text-red-600 font-medium">No tienes permisos para ver esta página</p>
        </div>
      );
    }

    return (
      <div className="card" data-name="user-table" data-file="components/UserTable.js">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{user.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                  <td className="px-6 py-4 text-sm">{getRoleBadge(user.role)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UserTable component error:', error);
    return null;
  }
}