import express from 'express';
import { User } from '../models/User.js';
import { Pet } from '../models/Pet.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Obter perfil do usuário
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar usuário' });
  }
});

// Obter pets do usuário
router.get('/me/pets', authenticateToken, async (req, res) => {
  try {
    const pets = await Pet.findByOwner(req.user.id);
    res.json(pets);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar pets' });
  }
});

// Obter pets adotados pelo usuário
router.get('/me/adoptions', authenticateToken, async (req, res) => {
  try {
    const allPets = await Pet.getAll();
    const adoptedPets = allPets.filter(p => p.adoptedBy === req.user.id);
    res.json(adoptedPets);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar adoções' });
  }
});

// Atualizar perfil
router.put('/me', authenticateToken, async (req, res) => {
  try {
    const { name, phone } = req.body;
    const updates = {};

    if (name) updates.name = name;
    if (phone !== undefined) updates.phone = phone;

    const updatedUser = await User.update(req.user.id, updates);
    const { password, ...userWithoutPassword } = updatedUser;
    
    res.json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar perfil' });
  }
});

export default router;
