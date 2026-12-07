const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const { requireAuth, requireAdmin, requireSelf } = require('../middleware/auth');

const secret = 'unit-test-secret-that-is-longer-than-thirty-two-characters';
process.env.JWT_SECRET = secret;

const responseMock = () => {
  const response = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
  return response;
};

test('requireAuth rejects requests without a bearer token', () => {
  const req = { headers: {} };
  const res = responseMock();
  let continued = false;

  requireAuth(req, res, () => { continued = true; });

  assert.equal(res.statusCode, 401);
  assert.equal(continued, false);
});

test('requireAuth accepts a valid token and attaches the user identity', () => {
  const token = jwt.sign(
    { sub: '507f1f77bcf86cd799439011', role: 'user' },
    secret,
    { issuer: 'e-commerce-api', expiresIn: '5m' }
  );
  const req = { headers: { authorization: `Bearer ${token}` } };
  const res = responseMock();
  let continued = false;

  requireAuth(req, res, () => { continued = true; });

  assert.equal(continued, true);
  assert.equal(req.user.id, '507f1f77bcf86cd799439011');
  assert.equal(req.user.role, 'user');
});

test('requireAdmin rejects regular users', () => {
  const req = { user: { id: 'user-id', role: 'user' } };
  const res = responseMock();

  requireAdmin(req, res, () => assert.fail('Regular users must not pass admin middleware'));

  assert.equal(res.statusCode, 403);
});

test('requireSelf rejects a request targeting another user', () => {
  const req = { user: { id: 'owner-id' }, params: { userId: 'other-id' }, body: {} };
  const res = responseMock();

  requireSelf(req, res, () => assert.fail('Cross-user access must be rejected'));

  assert.equal(res.statusCode, 403);
});

test('requireSelf allows the authenticated user to access their own data', () => {
  const req = { user: { id: 'owner-id' }, params: { userId: 'owner-id' }, body: {} };
  const res = responseMock();
  let continued = false;

  requireSelf(req, res, () => { continued = true; });

  assert.equal(continued, true);
});
