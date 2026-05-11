import DataService from '../services/data.service.js';

export const getAllCards = async (req, res) => {
    try {
        const { category } = req.params;
        const cards = await DataService.getAll(category);
        res.json(cards);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getCardById = async (req, res) => {
    try {
        const { category, id } = req.params;
        const card = await DataService.getById(category, id);
        if (!card) return res.status(404).json({ error: 'Carta não encontrada' });
        res.json(card);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createCard = async (req, res) => {
    try {
        const { category } = req.params;
        const { nome, ...rest } = req.body;
        
        if (!nome) return res.status(400).json({ error: 'O nome da carta é obrigatório' });
        
        const newCard = await DataService.create(category, { nome, ...rest });
        console.log(`[POST] Nova carta adicionada em ${category}: ${nome}`);
        res.status(201).json(newCard);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteCard = async (req, res) => {
    try {
        const { category, id } = req.params;
        const deleted = await DataService.delete(category, id);
        
        if (!deleted) return res.status(404).json({ error: 'Carta não encontrada para exclusão' });
        
        console.log(`[DELETE] Carta com ID ${id} removida de ${category}`);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
