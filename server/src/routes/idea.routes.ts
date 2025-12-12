import { Router, Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { Idea } from '../models/idea.model';
import { generateWithOllama } from '../services/ollama.service';

const router = Router();
const SECRET_KEY = process.env.JWT_SECRET || 'secret';

// Middleware to authenticate
const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    jwt.verify(token, SECRET_KEY, (err: any, decoded: any) => {
        if (err) return res.status(403).json({ error: 'Forbidden' });
        (req as any).userId = decoded.userId;
        next();
    });
};

router.get('/', authenticate, async (req: any, res) => {
    const ideas = await Idea.findAll({ where: { userId: req.userId } });
    res.json(ideas);
});

router.post('/', authenticate, async (req: any, res) => {
    const { content } = req.body;
    const newIdea = await Idea.create({ content, userId: req.userId });
    res.status(201).json(newIdea);
});

router.delete('/:id', authenticate, async (req: any, res) => {
    const { id } = req.params;
    await Idea.destroy({ where: { id, userId: req.userId } });
    res.status(204).send();
});

router.post('/:id/generate', authenticate, async (req: any, res) => {
    const { id } = req.params;
    const idea = await Idea.findOne({ where: { id, userId: req.userId } });
    if (!idea) return res.status(404).json({ error: 'Idea not found' });

    const generated = await generateWithOllama(idea.content);
    idea.generatedPrompt = generated;
    await idea.save();
    res.json(idea);
});

export default router;
