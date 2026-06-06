import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { categories, products } from './catalog.js';

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) reject(new Error('Payload demasiado grande'));
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('JSON inválido'));
      }
    });
  });
}

function validateOrder(payload) {
  const issues = [];
  if (!payload.customer || typeof payload.customer !== 'object') issues.push('customer es obligatorio');
  if (!payload.customer?.name || payload.customer.name.length < 2) issues.push('customer.name debe tener al menos 2 caracteres');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.customer?.email ?? '')) issues.push('customer.email debe ser válido');
  if (!payload.customer?.address || payload.customer.address.length < 8) issues.push('customer.address debe tener al menos 8 caracteres');
  if (!Array.isArray(payload.items) || payload.items.length === 0) issues.push('items debe incluir al menos un producto');

  for (const [index, item] of (payload.items ?? []).entries()) {
    if (!item.productId) issues.push(`items.${index}.productId es obligatorio`);
    if (!item.size) issues.push(`items.${index}.size es obligatorio`);
    if (!item.color) issues.push(`items.${index}.color es obligatorio`);
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) issues.push(`items.${index}.quantity debe ser entero entre 1 y 10`);
  }

  return issues;
}

async function serveStatic(req, res, publicDir = 'frontend') {
  const url = new URL(req.url, 'http://localhost');
  const requested = url.pathname === '/' ? '/index.html' : url.pathname;
  const safePath = normalize(requested).replace(/^([/\\])+/, '');
  const filePath = join(process.cwd(), publicDir, safePath);

  if (!filePath.startsWith(join(process.cwd(), publicDir))) {
    sendJson(res, 403, { message: 'Acceso no permitido' });
    return;
  }

  try {
    const file = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[extname(filePath)] ?? 'application/octet-stream' });
    res.end(file);
  } catch {
    const index = await readFile(join(process.cwd(), publicDir, 'index.html'));
    res.writeHead(200, { 'Content-Type': mimeTypes['.html'] });
    res.end(index);
  }
}

export async function handleRequest(req, res) {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  if (url.pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, service: 'shoppy-five-store', timestamp: new Date().toISOString() });
    return;
  }

  if (url.pathname === '/api/categories' && req.method === 'GET') {
    sendJson(res, 200, { categories });
    return;
  }

  if (url.pathname === '/api/products' && req.method === 'GET') {
    const category = url.searchParams.get('category');
    const q = url.searchParams.get('q');
    const sort = url.searchParams.get('sort') ?? 'featured';
    let filtered = [...products];

    if (category && category !== 'all') filtered = filtered.filter((product) => product.category === category);
    if (q) {
      const term = q.toLowerCase();
      filtered = filtered.filter((product) => [product.name, product.description, product.badge, product.category].join(' ').toLowerCase().includes(term));
    }
    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    sendJson(res, 200, { products: filtered, total: filtered.length });
    return;
  }

  if (url.pathname.startsWith('/api/products/') && req.method === 'GET') {
    const id = decodeURIComponent(url.pathname.replace('/api/products/', ''));
    const product = products.find((item) => item.id === id);
    sendJson(res, product ? 200 : 404, product ? { product } : { message: 'Producto no encontrado' });
    return;
  }

  if (url.pathname === '/api/orders' && req.method === 'POST') {
    try {
      const payload = await parseBody(req);
      const issues = validateOrder(payload);
      if (issues.length > 0) {
        sendJson(res, 400, { message: 'Pedido inválido', issues });
        return;
      }

      const items = payload.items.map((item) => {
        const product = products.find((entry) => entry.id === item.productId);
        if (!product) return null;
        return { ...item, name: product.name, unitPrice: product.price, lineTotal: product.price * item.quantity };
      });

      if (items.some((item) => item === null)) {
        sendJson(res, 400, { message: 'El pedido contiene productos inexistentes' });
        return;
      }

      const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);
      const shipping = subtotal >= 60 ? 0 : 4.99;
      sendJson(res, 201, {
        order: {
          id: `SF-${Date.now()}`,
          status: 'confirmed',
          customer: payload.customer,
          items,
          subtotal: Number(subtotal.toFixed(2)),
          shipping,
          total: Number((subtotal + shipping).toFixed(2))
        }
      });
      return;
    } catch (error) {
      sendJson(res, 400, { message: error.message });
      return;
    }
  }

  if (url.pathname.startsWith('/api/')) {
    sendJson(res, 404, { message: 'Ruta no encontrada' });
    return;
  }

  await serveStatic(req, res);
}
