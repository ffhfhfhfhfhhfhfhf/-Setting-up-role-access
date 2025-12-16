import { userManager, UserRole } from '../userManager.js';

export function renderPage2() {
  const app = document.getElementById('app');

  if (!userManager.hasRole(UserRole.ROLE_2)) {
    app.innerHTML = `
      <div class="page-container">
        <div class="access-denied">
          <h2>Доступ запрещен</h2>
          <p>Эта страница доступна только для роли ROLE_2</p>
        </div>
      </div>
    `;
    return;
  }

  app.innerHTML = `
    <div class="page-container">
      <div class="page-content">
        <h1>Страница 2</h1>
        <div class="page-info">
          <p class="page-description">
            Это страница для пользователей с ролью <strong>ROLE_2</strong>.
          </p>
          <div class="content-section">
            <h2>Контент для роли 2</h2>
            <p>
              На этой странице представлен уникальный контент, предназначенный
              исключительно для пользователей со второй ролью. Здесь вы найдете
              специализированные инструменты и информацию.
            </p>
            <div class="feature-list">
              <div class="feature-item">
                <span>Расширенные возможности роли 2</span>
              </div>
              <div class="feature-item">
                <span>Аналитика и отчеты</span>
              </div>
              <div class="feature-item">
                <span>Управление ресурсами роли 2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

