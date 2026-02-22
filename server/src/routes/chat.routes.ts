import { Router } from 'express';
import { chatService } from '../services/chat.service.js';
import { Response } from 'express';

const router = Router();

router.get('/models', async (req, res, next) => {
    try {
        const models = await chatService.getModels();
        res.json(models);
    } catch (error) {
        next(error);
    }
});

router.post('/chat', async (req, res, next) => {
    try {
        const { model, messages, stream, options } = req.body;
        console.log(`[Chat] Request for model: ${model}, stream: ${stream}`);
        console.log(`[Chat] Messages count: ${messages?.length}`);

        if (!model || !messages) {
            return res.status(400).json({ error: 'Model and messages are required' });
        }

        const ollamaResponse = await chatService.startChat({
            model,
            messages,
            stream: stream !== false,
            options
        });

        if (stream !== false) {
            res.setHeader('Content-Type', 'text/event-stream');
            res.setHeader('Cache-Control', 'no-cache');
            res.setHeader('Connection', 'keep-alive');

            if (!ollamaResponse.body) {
                throw new Error('Ollama response body is empty');
            }

            // Pipe the body to the response
            // node-fetch 3.x body is a NodeJS ReadableStream
            (ollamaResponse.body as any).pipe(res);
        } else {
            const data = await ollamaResponse.json();
            res.json(data);
        }
    } catch (error) {
        next(error);
    }
});

export default router;
