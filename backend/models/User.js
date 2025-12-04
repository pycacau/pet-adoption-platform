import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const USERS_FILE = path.join(__dirname, '../data/users.json');

// Inicializar arquivo de usuários se não existir
async function initUsersFile() {
  try {
    await fs.access(USERS_FILE);
  } catch {
    await fs.mkdir(path.dirname(USERS_FILE), { recursive: true });
    await fs.writeFile(USERS_FILE, JSON.stringify([], null, 2));
  }
}

export class User {
  static async create(userData) {
    await initUsersFile();
    const users = await this.getAll();
    
    // Verificar se email já existe
    if (users.find(u => u.email === userData.email)) {
      throw new Error('Email já cadastrado');
    }

    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
    return newUser;
  }

  static async getAll() {
    await initUsersFile();
    const data = await fs.readFile(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  }

  static async findByEmail(email) {
    const users = await this.getAll();
    return users.find(u => u.email === email);
  }

  static async findById(id) {
    const users = await this.getAll();
    return users.find(u => u.id === id);
  }

  static async update(id, updates) {
    const users = await this.getAll();
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) {
      throw new Error('Usuário não encontrado');
    }

    users[index] = { ...users[index], ...updates };
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
    return users[index];
  }
}
