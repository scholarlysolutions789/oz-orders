// Simple in-memory store (resets every time you restart the app)
const orders = new Map();
let nextId = 1;

module.exports = {
  create(order) {
    const id = String(nextId++);
    const record = { id, status: 'pending', ...order };
    orders.set(id, record);
    return record;
  },
  get(id) {
    return orders.get(id) || null;
  },
  update(id, patch) {
    const current = orders.get(id);
    if (!current) return null;
    const updated = { ...current, ...patch, id };
    orders.set(id, updated);
    return updated;
  },
  list() {
    return Array.from(orders.values());
  },
  reset() {
    orders.clear();
    nextId = 1;
  }
};
