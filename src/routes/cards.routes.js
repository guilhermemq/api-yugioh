import { Router } from 'express';
import * as CardsController from '../controllers/cards.controller.js';

const router = Router();

// Middleware para validar categoria
const validateCategory = (req, res, next) => {
    const validCategories = ['monstros', 'magias', 'armadilhas'];
    if (!validCategories.includes(req.params.category)) {
        return res.status(400).json({ error: 'Categoria inválida. Use: monstros, magias ou armadilhas.' });
    }
    next();
};

/**
 * @swagger
 * /api/{category}:
 *   get:
 *     summary: Lista todas as cartas de uma categoria
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema:
 *           type: string
 *           enum: [monstros, magias, armadilhas]
 *     responses:
 *       200:
 *         description: Lista de cartas retornada com sucesso
 */
router.get('/:category', validateCategory, CardsController.getAllCards);

/**
 * @swagger
 * /api/{category}/{id}:
 *   get:
 *     summary: Obtém uma carta específica pelo ID
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Dados da carta
 *       404:
 *         description: Carta não encontrada
 */
router.get('/:category/:id', validateCategory, CardsController.getCardById);

/**
 * @swagger
 * /api/{category}:
 *   post:
 *     summary: Adiciona uma nova carta
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *             properties:
 *               nome:
 *                 type: string
 *               ataque:
 *                 type: integer
 *               defesa:
 *                 type: integer
 *               tipo:
 *                 type: string
 *               efeito:
 *                 type: string
 *     responses:
 *       201:
 *         description: Carta criada com sucesso
 */
router.post('/:category', validateCategory, CardsController.createCard);

/**
 * @swagger
 * /api/{category}/{id}:
 *   delete:
 *     summary: Remove uma carta pelo ID
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       204:
 *         description: Carta removida com sucesso
 *       404:
 *         description: Carta não encontrada
 */
router.delete('/:category/:id', validateCategory, CardsController.deleteCard);

export default router;
