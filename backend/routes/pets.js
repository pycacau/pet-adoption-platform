import express from 'express';
import { Pet } from '../models/Pet.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Listar todos os pets (público)
router.get('/', async (req, res) => {
  try {
    const { adopted, species, search } = req.query;
    let pets = await Pet.getAll();

    // Filtrar por status de adoção
    if (adopted !== undefined) {
      pets = pets.filter(p => p.adopted === (adopted === 'true'));
    }

    // Filtrar por espécie
    if (species) {
      pets = pets.filter(p => p.species?.toLowerCase() === species.toLowerCase());
    }

    // Buscar por nome ou descrição
    if (search) {
      const searchLower = search.toLowerCase();
      pets = pets.filter(p => 
        p.name?.toLowerCase().includes(searchLower) ||
        p.description?.toLowerCase().includes(searchLower)
      );
    }

    res.json(pets);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar pets' });
  }
});

// Buscar pet por ID (público)
router.get('/:id', async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    
    if (!pet) {
      return res.status(404).json({ error: 'Pet não encontrado' });
    }

    res.json(pet);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar pet' });
  }
});

// Criar novo pet (requer autenticação)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, species, breed, age, gender, size, description, image } = req.body;

    if (!name || !species) {
      return res.status(400).json({ error: 'Nome e espécie são obrigatórios' });
    }

    const pet = await Pet.create({
      name,
      species,
      breed: breed || '',
      age: age || '',
      gender: gender || '',
      size: size || '',
      description: description || '',
      image: image || '',
      ownerId: req.user.id
    });

    res.status(201).json(pet);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar pet' });
  }
});

// Atualizar pet (requer autenticação - apenas o dono)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ error: 'Pet não encontrado' });
    }

    if (pet.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'Você não tem permissão para editar este pet' });
    }

    const updatedPet = await Pet.update(req.params.id, req.body);
    res.json(updatedPet);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar pet' });
  }
});

// Deletar pet (requer autenticação - apenas o dono)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ error: 'Pet não encontrado' });
    }

    if (pet.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'Você não tem permissão para deletar este pet' });
    }

    await Pet.delete(req.params.id);
    res.json({ message: 'Pet deletado com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar pet' });
  }
});

// Adotar pet (requer autenticação)
router.post('/:id/adopt', authenticateToken, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ error: 'Pet não encontrado' });
    }

    if (pet.ownerId === req.user.id) {
      return res.status(400).json({ error: 'Você não pode adotar seu próprio pet' });
    }

    const adoptedPet = await Pet.adopt(req.params.id, req.user.id);
    res.json(adoptedPet);
  } catch (error) {
    if (error.message === 'Pet já foi adotado') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Erro ao adotar pet' });
  }
});

export default router;
