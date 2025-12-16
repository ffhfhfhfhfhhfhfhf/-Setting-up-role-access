import { userManager, UserRole } from '../userManager.js';
import { renderNavigation } from '../navigation.js';

export function renderProfile() {
  const app = document.getElementById('app');
  const user = userManager.getUser();

  let isEditing = false;
  let name = user.name;
  let email = user.email;

  function render() {
    app.innerHTML = `
      <div class="profile-container">
        <div class="profile-card">
          <h2>Профиль пользователя</h2>
          
          <div class="avatar-section">
            <div class="avatar-wrapper" id="avatarWrapper">
              ${user.avatar ? `
                <img src="${user.avatar}" alt="Аватар" class="avatar" />
              ` : `
                <div class="avatar-placeholder">
                  <span>${user.name.charAt(0).toUpperCase()}</span>
                </div>
              `}
              <div class="avatar-overlay">
                <span>Изменить фото</span>
              </div>
            </div>
            <input
              type="file"
              id="avatarInput"
              accept="image/*"
              style="display: none;"
            />
          </div>

          <div class="profile-info">
            ${isEditing ? `
              <div class="form-group">
                <label for="nameInput">Имя:</label>
                <input
                  id="nameInput"
                  type="text"
                  value="${name}"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label for="emailInput">Почта:</label>
                <input
                  id="emailInput"
                  type="email"
                  value="${email}"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label>Роли:</label>
                <div class="roles-selector">
                  ${Object.values(UserRole).map(role => `
                    <label class="role-checkbox">
                      <input
                        type="checkbox"
                        value="${role}"
                        ${user.roles.includes(role) ? 'checked' : ''}
                        class="role-input"
                      />
                      <span>${role}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
              <div class="form-actions">
                <button id="saveBtn" class="btn btn-primary">Сохранить</button>
                <button id="cancelBtn" class="btn btn-secondary">Отмена</button>
              </div>
            ` : `
              <div class="info-row">
                <span class="info-label">Имя:</span>
                <span class="info-value">${user.name}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Почта:</span>
                <span class="info-value">${user.email}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Роли:</span>
                <span class="info-value">${user.roles.join(', ')}</span>
              </div>
              <button id="editBtn" class="btn btn-primary">Редактировать профиль</button>
            `}
          </div>
        </div>
      </div>
    `;

    // Обработчики событий
    const avatarWrapper = document.getElementById('avatarWrapper');
    const avatarInput = document.getElementById('avatarInput');

    if (avatarWrapper && avatarInput) {
      avatarWrapper.addEventListener('click', () => {
        avatarInput.click();
      });

      avatarInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (reader.result) {
              userManager.updateAvatar(reader.result);
              // Обновляем локальную переменную user
              Object.assign(user, userManager.getUser());
              render();
              renderNavigation();
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }

    const editBtn = document.getElementById('editBtn');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        isEditing = true;
        name = user.name;
        email = user.email;
        render();
      });
    }

    const saveBtn = document.getElementById('saveBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('nameInput');
        const emailInput = document.getElementById('emailInput');
        const roleInputs = document.querySelectorAll('.role-input:checked');
        
        name = nameInput.value;
        email = emailInput.value;
        const roles = Array.from(roleInputs).map(input => input.value);

        userManager.updateUser({ name, email, roles });
        // Обновляем локальную переменную user
        Object.assign(user, userManager.getUser());
        isEditing = false;
        render();
        renderNavigation();
      });
    }

    const cancelBtn = document.getElementById('cancelBtn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        isEditing = false;
        name = user.name;
        email = user.email;
        render();
      });
    }
  }

  render();
}

