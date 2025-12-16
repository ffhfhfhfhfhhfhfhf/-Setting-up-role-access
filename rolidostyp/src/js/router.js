// Простой роутер

class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = '';
    this.init();
  }

  init() {
    window.addEventListener('popstate', () => {
      this.handleRoute();
    });
    this.handleRoute();
  }

  addRoute(path, handler) {
    this.routes[path] = handler;
  }

  navigate(path) {
    window.history.pushState({}, '', path);
    this.handleRoute();
  }

  handleRoute() {
    const path = window.location.pathname;
    const handler = this.routes[path] || this.routes['/'];
    
    if (handler) {
      this.currentRoute = path;
      handler();
    }
  }

  getCurrentRoute() {
    return this.currentRoute;
  }
}

export const router = new Router();

