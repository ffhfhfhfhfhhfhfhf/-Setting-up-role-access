import { router } from './router.js';
import { renderNavigation } from './navigation.js';
import { renderHome } from './pages/home.js';
import { renderPage1 } from './pages/page1.js';
import { renderPage2 } from './pages/page2.js';
import { renderPage3 } from './pages/page3.js';
import { renderProfile } from './pages/profile.js';
import { userManager } from './userManager.js';

// Настройка роутов
router.addRoute('/', () => {
  renderNavigation();
  renderHome();
});

router.addRoute('/page1', () => {
  renderNavigation();
  renderPage1();
});

router.addRoute('/page2', () => {
  renderNavigation();
  renderPage2();
});

router.addRoute('/page3', () => {
  renderNavigation();
  renderPage3();
});

router.addRoute('/profile', () => {
  renderNavigation();
  renderProfile();
});

// Обновление навигации при изменении пользователя
userManager.subscribe(() => {
  renderNavigation();
});

// Первоначальная отрисовка
renderNavigation();

