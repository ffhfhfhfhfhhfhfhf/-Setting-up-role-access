import { userManager, UserRole } from '../userManager.js';

export function renderHome() {
  const app = document.getElementById('app');
  const user = userManager.getUser();

  app.innerHTML = `
    <div class="home-container">
      <div class="home-content">
        <h1>Добро пожаловать, ${user.name}!</h1>
        <p class="home-subtitle">Выберите страницу для просмотра</p>
        
        <div class="pages-grid">
          ${userManager.hasRole(UserRole.ROLE_1) ? `
            <a href="/page1" class="page-card">
              <h3>Страница 1</h3>
              <p>Доступна для роли 1</p>
            </a>
          ` : ''}
          
          ${userManager.hasRole(UserRole.ROLE_2) ? `
            <a href="/page2" class="page-card">
              <h3>Страница 2</h3>
              <p>Доступна для роли 2</p>
            </a>
          ` : ''}
          
          ${(userManager.hasRole(UserRole.ROLE_3) || userManager.hasRole(UserRole.ROLE_4)) ? `
            <a href="/page3" class="page-card">
              <h3>Страница 3</h3>
              <p>Доступна для ролей 3 и 4</p>
            </a>
          ` : ''}
          
          <a href="/profile" class="page-card">
            <h3>Профиль</h3>
            <p>Управление профилем</p>
          </a>
        </div>

        <div class="user-roles-info">
          <h3>Ваши роли:</h3>
          <div class="roles-list">
            ${user.roles.map(role => `
              <span class="role-badge">${role}</span>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  // Обработка кликов по ссылкам
  app.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      import('../router.js').then(({ router }) => {
        router.navigate(href);
      });
    });
  });
}

