import swaggerJsdoc from 'swagger-jsdoc';
import env from './env.js';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Study & Skill Tracker API',
    version: '1.0.0',
    description:
      'A comprehensive REST API for tracking study progress, skills, goals, and achievements. Features include spaced repetition, XP/leveling system, streak tracking, analytics, and more.',
    contact: {
      name: 'API Support',
      email: 'support@studytracker.com',
    },
    license: {
      name: 'ISC',
    },
  },
  servers: [
    {
      url: `http://localhost:${env.PORT}/api/v1`,
      description: 'Development server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter your JWT access token',
      },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string' },
          errors: { type: 'array', items: { type: 'object' } },
        },
      },
      Pagination: {
        type: 'object',
        properties: {
          page: { type: 'integer', example: 1 },
          limit: { type: 'integer', example: 10 },
          total: { type: 'integer', example: 100 },
          totalPages: { type: 'integer', example: 10 },
          hasNextPage: { type: 'boolean', example: true },
          hasPrevPage: { type: 'boolean', example: false },
        },
      },
      SuccessResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          message: { type: 'string' },
          data: { type: 'object' },
        },
      },
    },
  },
  security: [{ bearerAuth: [] }],
  tags: [
    { name: 'Auth', description: 'Authentication endpoints' },
    { name: 'Users', description: 'User management' },
    { name: 'Categories', description: 'Category management' },
    { name: 'Subjects', description: 'Subject management' },
    { name: 'Skills', description: 'Skill management' },
    { name: 'Topics', description: 'Topic management' },
    { name: 'Subtopics', description: 'Subtopic management' },
    { name: 'Study Sessions', description: 'Study session tracking' },
    { name: 'Notes', description: 'Notes management' },
    { name: 'Attachments', description: 'File attachment management' },
    { name: 'Goals', description: 'Goal tracking' },
    { name: 'Revisions', description: 'Spaced repetition revisions' },
    { name: 'Reminders', description: 'Reminder management' },
    { name: 'Achievements', description: 'Achievement/badge system' },
    { name: 'Daily Activity', description: 'Daily activity tracking' },
    { name: 'Notifications', description: 'Notification management' },
    { name: 'Resources', description: 'Learning resources' },
    { name: 'Analytics', description: 'Analytics and statistics' },
    { name: 'Dashboard', description: 'Dashboard data' },
    { name: 'Search', description: 'Full-text search' },
    { name: 'Export', description: 'Data export' },
  ],
};

const options = {
  swaggerDefinition,
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerSpec };
export default swaggerSpec;
