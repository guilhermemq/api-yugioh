import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Yu-Gi-Oh! API',
            version: '1.0.0',
            description: 'Uma API simples para gerenciar cartas de Yu-Gi-Oh!',
        },
        servers: [
            {
                url: 'http://localhost:3000',
            },
        ],
    },
    apis: ['./src/routes/*.js'], // Caminho para as anotações das rotas
};

export const swaggerSpec = swaggerJsdoc(options);
