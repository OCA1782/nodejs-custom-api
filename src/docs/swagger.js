const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Sample Products API',
      version: '2.0.0',
      description: 'Node.js + Express + PostgreSQL + Swagger + JWT örnek REST servisi'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local environment'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        Product: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Laptop' },
            price: { type: 'number', format: 'float', example: 45000 },
            stock: { type: 'integer', example: 10 },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' }
          }
        },
        ProductCreateRequest: {
          type: 'object',
          required: ['name', 'price', 'stock'],
          properties: {
            name: { type: 'string', example: 'Monitor' },
            price: { type: 'number', format: 'float', example: 8999.99 },
            stock: { type: 'integer', example: 15 }
          }
        },
        ProductUpdateRequest: {
          type: 'object',
          required: ['name', 'price', 'stock'],
          properties: {
            name: { type: 'string', example: 'Updated Monitor' },
            price: { type: 'number', format: 'float', example: 9999.99 },
            stock: { type: 'integer', example: 20 }
          }
        },
        RegisterRequest: {
          type: 'object',
          required: ['fullName', 'email', 'password'],
          properties: {
            fullName: { type: 'string', example: 'Özgür Can' },
            email: { type: 'string', example: 'ozgur@example.com' },
            password: { type: 'string', example: 'P@ssw0rd' }
          }
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'ozgur@example.com' },
            password: { type: 'string', example: 'P@ssw0rd' }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Beklenmeyen bir hata oluştu.' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJSDoc(options);
