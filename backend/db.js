import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const storageDir = path.resolve(__dirname, 'data');

if (!fs.existsSync(storageDir)) {
  fs.mkdirSync(storageDir, { recursive: true });
}

const dbFile = process.env.DB_FILE ? path.resolve(__dirname, process.env.DB_FILE) : path.join(storageDir, 'backend.json');

function initializeStore() {
  if (!fs.existsSync(dbFile)) {
    fs.writeFileSync(dbFile, JSON.stringify({ contacts: [] }, null, 2));
  }
}

function readStore() {
  try {
    const raw = fs.readFileSync(dbFile, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    fs.writeFileSync(dbFile, JSON.stringify({ contacts: [] }, null, 2));
    return { contacts: [] };
  }
}

function writeStore(store) {
  fs.writeFileSync(dbFile, JSON.stringify(store, null, 2));
}

export function saveContact(contact) {
  initializeStore();
  const store = readStore();
  const nextId = store.contacts.length > 0 ? store.contacts[store.contacts.length - 1].id + 1 : 1;
  const saved = { id: nextId, ...contact };
  store.contacts.push(saved);
  writeStore(store);
  return saved;
}

export function getRecentContacts(limit = 20) {
  initializeStore();
  const store = readStore();
  return store.contacts.slice(-limit).reverse();
}
