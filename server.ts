import express, { Request, Response } from 'express';

const app = express();
const port = 3000;

app.get('/', (req: Request, res: Response) => {
    res.send('<h1>Привіт!</h1><p>Сервер на Express + TypeScript працює.</p>');
});

app.listen(port, () => {
    console.log(`Сервер запущено: http://localhost:${port}`);
});