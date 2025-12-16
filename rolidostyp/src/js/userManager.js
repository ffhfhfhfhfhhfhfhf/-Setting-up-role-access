// Управление пользователем и ролями

export const UserRole = {
  ROLE_1: 'ROLE_1',
  ROLE_2: 'ROLE_2',
  ROLE_3: 'ROLE_3',
  ROLE_4: 'ROLE_4',
};

class UserManager {
  constructor() {
    this.user = this.loadUser() || {
      id: '1',
      name: 'Иван Иванов',
      email: 'ivan@example.com',
      avatar: null,
      roles: [UserRole.ROLE_1],
    };
    this.listeners = [];
  }

  loadUser() {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  }

  saveUser() {
    localStorage.setItem('user', JSON.stringify(this.user));
    this.notifyListeners();
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notifyListeners() {
    this.listeners.forEach(callback => callback(this.user));
  }

  updateUser(updates) {
    this.user = { ...this.user, ...updates };
    this.saveUser();
  }

  updateAvatar(avatar) {
    this.user.avatar = avatar;
    this.saveUser();
  }

  hasRole(role) {
    return this.user.roles.includes(role);
  }

  getUser() {
    return this.user;
  }
}

export const userManager = new UserManager();

