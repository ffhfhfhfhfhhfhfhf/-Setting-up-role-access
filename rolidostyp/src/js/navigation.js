import { userManager, UserRole } from './userManager.js';
import { router } from './router.js';

export function renderNavigation() {
  const nav = document.getElementById('navigation');
  const user = userManager.getUser();

  nav.innerHTML = `
    <div class="nav-container">
      <a href="/" class="nav-logo">Система ролей</a>
      <div class="nav-links">
        <a href="/" class="nav-link ${router.getCurrentRoute() === '/' ? 'active' : ''}">Главная</a>
        ${userManager.hasRole(UserRole.ROLE_1) ? `
          <a href="/page1" class="nav-link ${router.getCurrentRoute() === '/page1' ? 'active' : ''}">Страница 1</a>
        ` : ''}
        ${userManager.hasRole(UserRole.ROLE_2) ? `
          <a href="/page2" class="nav-link ${router.getCurrentRoute() === '/page2' ? 'active' : ''}">Страница 2</a>
        ` : ''}
        ${(userManager.hasRole(UserRole.ROLE_3) || userManager.hasRole(UserRole.ROLE_4)) ? `
          <a href="/page3" class="nav-link ${router.getCurrentRoute() === '/page3' ? 'active' : ''}">Страница 3</a>
        ` : ''}
        <a href="/profile" class="nav-link ${router.getCurrentRoute() === '/profile' ? 'active' : ''}">Профиль</a>
      </div>
    </div>
  `;

  // Обработка кликов по ссылкам
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      router.navigate(href);
    });
  });
}

