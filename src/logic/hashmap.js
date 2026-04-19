export class HashMap {
  constructor() {
    this.map = new Map();
  }
  set(key, value) {
    this.map.set(key, value);
  }
  get(key) {
    return this.map.get(key) || null;
  }
  delete(key) {
    return this.map.delete(key);
  }
  has(key) {
    return this.map.has(key);
  }
  clear() {
    this.map.clear();
  }
  getEntries() {
    return Array.from(this.map.entries());
  }
  size() {
    return this.map.size;
  }
}
