import express from 'express';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './src/swagger/swagger.config.js';
import cardsRoutes from './src/routes/cards.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(morgan('dev')); // Log detalhado: :method :url :status :response-time ms - :res[content-length]

// Rotas
app.use('/api', cardsRoutes);

// Documentação
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rota raiz redireciona para docs
app.get('/', (req, res) => {
    res.send('<h1>Yu-Gi-Oh! API</h1><p>Acesse a documentação em <a href="/docs">/docs</a></p>');
});

// Middleware de tratamento de erro global
app.use((err, req, res, next) => {
    console.error(`[ERROR] ${err.stack}`);
    res.status(500).json({ error: 'Erro interno no servidor' });
});

app.listen(PORT, () => {
    console.log(`
    ██╗   ██╗██╗   ██╗ ██████╗ ██╗ ██████╗ ██╗  ██╗
    ╚██╗ ██╔╝██║   ██║██╔════╝ ██║██╔═══██╗██║  ██║
     ╚████╔╝ ██║   ██║██║  ███╗██║██║   ██║███████║
      ╚██╔╝  ██║   ██║██║   ██║██║██║   ██║██╔══██║
       ██║   ╚██████╔╝╚██████╔╝██║╚██████╔╝██║  ██║
       ╚═╝    ╚═════╝  ╚═════╝ ╚═╝ ╚═════╝ ╚═╝  ╚═╝
    `);
    console.log(`Servidor Yu-Gi-Oh! rodando na porta ${PORT}`);
    console.log(`Documentação disponível em: http://localhost:${PORT}/docs`);
});