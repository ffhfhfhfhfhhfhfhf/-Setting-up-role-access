import { userManager, UserRole } from '../userManager.js';

export function renderPage3() {
  const app = document.getElementById('app');

  const hasRole3 = userManager.hasRole(UserRole.ROLE_3);
  const hasRole4 = userManager.hasRole(UserRole.ROLE_4);

  if (!hasRole3 && !hasRole4) {
    app.innerHTML = `
      <div class="page-container">
        <div class="access-denied">
          <h2>Доступ запрещен</h2>
          <p>Эта страница доступна только для ролей ROLE_3 и ROLE_4</p>
        </div>
      </div>
    `;
    return;
  }

  // Разный контент в зависимости от роли
  let content = '';
  
  if (hasRole3 && hasRole4) {
    content = `
      <div class="content-section">
        <h2>Контент для роли 3 и 4</h2>
        <p>
          У вас есть обе роли - ROLE_3 и ROLE_4. Вы имеете доступ ко всем функциям
          обеих ролей и можете использовать расширенные возможности системы.
        </p>
        <div class="feature-list">
          <div class="feature-item">
            <span>Полный доступ к функциям роли 3</span>
          </div>
          <div class="feature-item">
            <span>Полный доступ к функциям роли 4</span>
          </div>
          <div class="feature-item">
            <span>Комбинированные возможности</span>
          </div>
        </div>
      </div>
    `;
  } else if (hasRole3) {
    content = `
      <div class="content-section">
        <h2>Контент для роли 3</h2>
        <p>
          Это страница для пользователей с ролью <strong>ROLE_3</strong>.
          Здесь представлен специализированный контент и функции, доступные
          только для этой роли.
        </p>
        <div class="feature-list">
          <div class="feature-item">
            <span>Специальные функции роли 3</span>
          </div>
          <div class="feature-item">
            <span>Управление данными роли 3</span>
          </div>
          <div class="feature-item">
            <span>Аналитика и мониторинг</span>
          </div>
        </div>
      </div>
    `;
  } else if (hasRole4) {
    content = `
      <div class="content-section">
        <h2>Контент для роли 4</h2>
        <p>
          Это страница для пользователей с ролью <strong>ROLE_4</strong>.
          Здесь представлен уникальный контент и инструменты, предназначенные
          специально для этой роли.
        </p>
        <div class="feature-list">
          <div class="feature-item">
            <span>Эксклюзивные функции роли 4</span>
          </div>
          <div class="feature-item">
            <span>Расширенное управление</span>
          </div>
          <div class="feature-item">
            <span>Премиум возможности</span>
          </div>
        </div>
      </div>
    `;
  }

  app.innerHTML = `
    <div class="page-container">
      <div class="page-content">
        <h1>Страница 3</h1>
        <div class="page-info">
          <p class="page-description">
            Это страница для пользователей с ролями <strong>ROLE_3</strong> и/или <strong>ROLE_4</strong>.
          </p>
          ${content}
        </div>
      </div>
    </div>
  `;
}

