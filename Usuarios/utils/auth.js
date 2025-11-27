const USERS_DB = [
  { id: 1, email: 'super@admin.com', password: 'super123', name: 'Super Admin 1', role: 'superuser' },
  { id: 2, email: 'super2@admin.com', password: 'super123', name: 'Super Admin 2', role: 'superuser' },
  { id: 3, email: 'admin@company.com', password: 'admin123', name: 'Admin User 1', role: 'admin' },
  { id: 4, email: 'admin2@company.com', password: 'admin123', name: 'Admin User 2', role: 'admin' },
  { id: 5, email: 'user@company.com', password: 'user123', name: 'Regular User 1', role: 'user' },
  { id: 6, email: 'user2@company.com', password: 'user123', name: 'Regular User 2', role: 'user' }
];

async function loginUser(email, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = USERS_DB.find(u => u.email === email && u.password === password);
      
      if (user) {
        const userData = { id: user.id, email: user.email, name: user.name, role: user.role };
        localStorage.setItem('currentUser', JSON.stringify(userData));
        resolve({ success: true, user: userData });
      } else {
        resolve({ success: false, message: 'Credenciales incorrectas' });
      }
    }, 500);
  });
}

function logoutUser() {
  localStorage.removeItem('currentUser');
}

function getCurrentUser() {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
}

function getAllUsers() {
  return USERS_DB.map(u => ({
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role
  }));
}