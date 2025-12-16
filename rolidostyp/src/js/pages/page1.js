import { userManager, UserRole } from '../userManager.js';

export function renderPage1() {
  const app = document.getElementById('app');

  if (!userManager.hasRole(UserRole.ROLE_1)) {
    app.innerHTML = `
      <div class="page-container">
        <div class="access-denied">
          <h2>Доступ запрещен</h2>
          <p>Эта страница доступна только для роли ROLE_1</p>
        </div>
      </div>
    `;
    return;
  }

  app.innerHTML = `
    <div class="page-container">
      <div class="page-content">
        <h1>Страница 1</h1>
        <div class="page-info">
          <p class="page-description">
            Это страница для пользователей с ролью <strong>ROLE_1</strong>.
          </p>
          <div class="content-section">
            <h2>Контент для роли 1</h2>
            <p>
              Здесь отображается специальный контент, доступный только пользователям
              с первой ролью. Вы можете просматривать и работать с данными,
              предназначенными для этой роли.
            </p>
            <div class="feature-list">
              <div class="feature-item">
                <span>Доступ к функциям роли 1</span>
              </div>
              <div class="feature-item">
                <span>Просмотр специальных данных</span>
              </div>
              <div class="feature-item">
                <span>Управление контентом роли 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

