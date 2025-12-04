import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PETS_FILE = path.join(__dirname, '../data/pets.json');

// Inicializar arquivo de pets se não existir
async function initPetsFile() {
  try {
    await fs.access(PETS_FILE);
  } catch {
    await fs.mkdir(path.dirname(PETS_FILE), { recursive: true });
    await fs.writeFile(PETS_FILE, JSON.stringify([], null, 2));
  }
}

export class Pet {
  static async create(petData) {
    await initPetsFile();
    const pets = await this.getAll();

    const newPet = {
      id: Date.now().toString(),
      ...petData,
      createdAt: new Date().toISOString(),
      adopted: false,
      adoptedBy: null,
      adoptedAt: null
    };

    pets.push(newPet);
    await fs.writeFile(PETS_FILE, JSON.stringify(pets, null, 2));
    return newPet;
  }

  static async getAll() {
    await initPetsFile();
    const data = await fs.readFile(PETS_FILE, 'utf-8');
    return JSON.parse(data);
  }

  static async findById(id) {
    const pets = await this.getAll();
    return pets.find(p => p.id === id);
  }

  static async findByOwner(ownerId) {
    const pets = await this.getAll();
    return pets.filter(p => p.ownerId === ownerId);
  }

  static async update(id, updates) {
    const pets = await this.getAll();
    const index = pets.findIndex(p => p.id === id);
    
    if (index === -1) {
      throw new Error('Pet não encontrado');
    }

    pets[index] = { ...pets[index], ...updates };
    await fs.writeFile(PETS_FILE, JSON.stringify(pets, null, 2));
    return pets[index];
  }

  static async delete(id) {
    const pets = await this.getAll();
    const filteredPets = pets.filter(p => p.id !== id);
    
    if (pets.length === filteredPets.length) {
      throw new Error('Pet não encontrado');
    }

    await fs.writeFile(PETS_FILE, JSON.stringify(filteredPets, null, 2));
    return true;
  }

  static async adopt(petId, userId) {
    const pet = await this.findById(petId);
    
    if (!pet) {
      throw new Error('Pet não encontrado');
    }

    if (pet.adopted) {
      throw new Error('Pet já foi adotado');
    }

    return await this.update(petId, {
      adopted: true,
      adoptedBy: userId,
      adoptedAt: new Date().toISOString()
    });
  }
}
