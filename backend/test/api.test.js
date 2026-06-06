import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { handleRequest } from '../src/app.js';

async function withServer(callback) {
  const server = createServer(handleRequest);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  try {
    await callback(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('lista productos y permite filtrar por categoría', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/products?category=streetwear`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.ok(body.total > 0);
    assert.ok(body.products.every((product) => product.category === 'streetwear'));
  });
});

test('crea un pedido válido', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer: { name: 'Ana Moda', email: 'ana@example.com', address: 'Calle Luna 123' },
        items: [{ productId: 'sf-basic-tee', size: 'M', color: 'Blanco/Negro', quantity: 2 }]
      })
    });
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.order.status, 'confirmed');
    assert.equal(body.order.total, 54.79);
  });
});

test('rechaza pedidos inválidos', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer: {}, items: [] })
    });
    const body = await response.json();
    assert.equal(response.status, 400);
    assert.equal(body.message, 'Pedido inválido');
  });
});
