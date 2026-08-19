// lib/db.js
//
// Lightweight persistence layer backing the API routes.
//
// This uses an in-memory store plus a JSON file on disk so data survives
// dev-server hot reloads within a single deployment instance. It is a
// drop-in seam: swap the four functions below for real queries (Prisma +
// Postgres, MongoDB, Supabase, etc.) without touching any API route code,
// because every route only imports from this file.

import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

function ensureStore(file) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(file)) fs.writeFileSync(file, "[]", "utf-8");
}

function readAll(file) {
  ensureStore(file);
  try {
    const raw = fs.readFileSync(file, "utf-8");
    return JSON.parse(raw || "[]");
  } catch {
    return [];
  }
}

function writeAll(file, records) {
  ensureStore(file);
  fs.writeFileSync(file, JSON.stringify(records, null, 2), "utf-8");
}

function generateId(prefix) {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  const ts = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${ts}${rand}`;
}

export function createOrder(order) {
  const records = readAll(ORDERS_FILE);
  const record = {
    id: generateId("DBY"),
    status: "pending",
    createdAt: new Date().toISOString(),
    ...order
  };
  records.push(record);
  writeAll(ORDERS_FILE, records);
  return record;
}

export function getOrder(id) {
  const records = readAll(ORDERS_FILE);
  return records.find((o) => o.id === id) || null;
}

export function updateOrderStatus(id, status, extra = {}) {
  const records = readAll(ORDERS_FILE);
  const idx = records.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  records[idx] = { ...records[idx], status, ...extra, updatedAt: new Date().toISOString() };
  writeAll(ORDERS_FILE, records);
  return records[idx];
}

export function createInquiry(inquiry) {
  const records = readAll(INQUIRIES_FILE);
  const record = {
    id: generateId("INQ"),
    createdAt: new Date().toISOString(),
    ...inquiry
  };
  records.push(record);
  writeAll(INQUIRIES_FILE, records);
  return record;
}

export function listInquiries() {
  return readAll(INQUIRIES_FILE);
}

export function listOrders() {
  return readAll(ORDERS_FILE);
}
