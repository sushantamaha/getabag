const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../index');
const User = require('../models/User');

// Mock mongoose connection to avoid connecting to real DB during simple tests
// However, for integration tests with supertest, we usually want a test DB.
// Here we will skip DB-dependent tests if not connected, or just test structure.
// For demonstration, we'll test the Health Check.

describe('API Health Check', () => {
  it('should return API is running', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.text).toBe('API is running...');
  });
});

// Note: To run full integration tests, configure a test database in beforeAll()
// and clear it in afterAll().
beforeAll(async () => {
  // Connect to a test database
  // await mongoose.connect(process.env.MONGO_URI_TEST);
});

afterAll(async () => {
  await mongoose.connection.close();
});
