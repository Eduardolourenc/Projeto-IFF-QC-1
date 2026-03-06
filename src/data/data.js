let users = [
    {
        id: 1,
        name: 'João Silva',
        email: 'joao@example.com',
        password: 'senha123',
        is_active: true,
        created_at: new Date('2024-01-15'),
        updated_at: new Date('2024-01-15')
    },
    {
        id: 2,
        name: 'Maria Santos',
        email: 'maria@example.com',
        password: 'senha456',
        is_active: true,
        created_at: new Date('2024-01-20'),
        updated_at: new Date('2024-01-20')
    },
    {
        id: 3,
        name: 'Pedro Oliveira',
        email: 'pedro@example.com',
        password: 'senha789',
        is_active: true,
        created_at: new Date('2024-02-01'),
        updated_at: new Date('2024-02-01')
    }
];

let nextId = users.length + 1;

export function getAllUsers() {
    return users.map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        is_active: user.is_active,
        created_at: user.created_at,
        updated_at: user.updated_at
    }));
}

export function getUserById(id) {
    return users.find(user => user.id === id);
}

export function createUser(userData) {
    const emailExists = users.some(user => user.email === userData.email);
    
    if (emailExists) {
        return { success: false, message: 'E-mail já cadastrado' };
    }

    const newUser = {
        id: nextId++,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
    };

    users.push(newUser);

    return {
        success: true,
        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            is_active: newUser.is_active,
            created_at: newUser.created_at,
            updated_at: newUser.updated_at
        }
    };
}

export function updateUser(id, userData) {
    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return { success: false, message: 'Usuário não encontrado' };
    }

    if (userData.email && userData.email !== users[userIndex].email) {
        const emailExists = users.some((user, index) => 
            user.email === userData.email && index !== userIndex
        );

        if (emailExists) {
            return { success: false, message: 'E-mail já cadastrado' };
        }
    }

    if (userData.name) users[userIndex].name = userData.name;
    if (userData.email) users[userIndex].email = userData.email;
    if (userData.password) users[userIndex].password = userData.password;

    users[userIndex].updated_at = new Date();

    return {
        success: true,
        user: {
            id: users[userIndex].id,
            name: users[userIndex].name,
            email: users[userIndex].email,
            is_active: users[userIndex].is_active,
            created_at: users[userIndex].created_at,
            updated_at: users[userIndex].updated_at
        }
    };
}

export function deleteUser(id) {
    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return { success: false, message: 'Usuário não encontrado' };
    }

    users.splice(userIndex, 1);

    return { success: true, message: 'Usuário deletado com sucesso' };
}
