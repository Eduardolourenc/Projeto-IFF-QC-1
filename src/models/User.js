export class User {
    constructor(id, name, email, password, is_active = true, created_at = new Date(), updated_at = new Date()) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.is_active = is_active;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    isValid() {
        if (!this.name || this.name.trim().length === 0) {
            return { valid: false, message: 'Nome é obrigatório' };
        }

        if (!this.email || !this.validateEmail(this.email)) {
            return { valid: false, message: 'E-mail inválido' };
        }

        if (!this.password || this.password.length < 6) {
            return { valid: false, message: 'Senha deve ter no mínimo 6 caracteres' };
        }

        return { valid: true };
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            is_active: this.is_active,
            created_at: this.created_at,
            updated_at: this.updated_at
        };
    }
}
