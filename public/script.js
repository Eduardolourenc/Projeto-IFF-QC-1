const API_URL = 'http://localhost:3000/api/users';

const userForm = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordConfirmInput = document.getElementById('passwordConfirm');
const formMessage = document.getElementById('formMessage');
const usersList = document.getElementById('usersList');

userForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const passwordConfirm = passwordConfirmInput.value;

    formMessage.classList.remove('success', 'error');
    formMessage.style.display = 'none';

    if (password !== passwordConfirm) {
        showMessage('As senhas não coincidem!', 'error');
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Usuário cadastrado com sucesso!', 'success');
            userForm.reset();
            loadUsers();
        } else {
            showMessage(data.message || 'Erro ao cadastrar usuário', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showMessage('Erro na conexão com o servidor', 'error');
    }
});

async function loadUsers() {
    try {
        const response = await fetch(API_URL);
        const users = await response.json();

        if (users.length === 0) {
            usersList.innerHTML = '<div class="empty-message">Nenhum usuário cadastrado ainda.</div>';
            return;
        }

        usersList.innerHTML = '';

        const ul = document.createElement('ul');
        ul.className = 'users-list';

        users.forEach(user => {
            const li = document.createElement('li');
            li.className = 'user-item';
            li.innerHTML = `
                <div class="user-info">
                    <div class="user-name">${escapeHtml(user.name)}</div>
                    <div class="user-email">${escapeHtml(user.email)}</div>
                </div>
                <div class="user-actions">
                    <button class="btn-delete" onclick="deleteUser(${user.id})">Deletar</button>
                </div>
            `;
            ul.appendChild(li);
        });

        usersList.innerHTML = '';
        usersList.appendChild(ul);
    } catch (error) {
        console.error('Erro ao carregar usuários:', error);
        usersList.innerHTML = '<div class="error">Erro ao carregar usuários</div>';
    }
}

async function deleteUser(id) {
    if (!confirm('Tem certeza que deseja deletar este usuário?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Usuário deletado com sucesso!', 'success');
            loadUsers();
        } else {
            showMessage(data.message || 'Erro ao deletar usuário', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showMessage('Erro na conexão com o servidor', 'error');
    }
}

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.classList.add(type);
    formMessage.style.display = 'block';
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

loadUsers();
