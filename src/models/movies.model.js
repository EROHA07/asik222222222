const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const DATA_FILE = path.join(__dirname, "..", "..", "data", "movies.json");
const FIELDS = ["title", "genre", "year", "rating"];
function validateMovie(input, partial = false) {
  const errors = [];
  const currentYear = new Date().getFullYear();
  if (!input || typeof input !== "object" || Array.isArray(input)) return ["request body must be a JSON object"];
  for (const key of Object.keys(input)) if (![...FIELDS, "id", "createdAt", "updatedAt"].includes(key)) errors.push(`${key} is not an allowed field`);
  if (!partial) for (const field of FIELDS) if (!(field in input) || input[field] === "" || input[field] === null) errors.push(`${field} is required`);
  if ("title" in input && (typeof input.title !== "string" || !input.title.trim())) errors.push("title must be a non-empty string");
  if ("genre" in input && (typeof input.genre !== "string" || !input.genre.trim())) errors.push("genre must be a non-empty string");
  if ("year" in input && (!Number.isInteger(input.year) || input.year < 1888 || input.year > currentYear)) errors.push(`year must be an integer from 1888 to ${currentYear}`);
  if ("rating" in input && (typeof input.rating !== "number" || input.rating < 0 || input.rating > 10)) errors.push("rating must be a number from 0 to 10");
  return errors;
}
function pickFields(input) { const result = {}; for (const field of FIELDS) if (field in input) result[field] = input[field]; return result; }
async function readAll() { return JSON.parse(await fs.readFile(DATA_FILE, "utf8")); }
async function writeAll(items) { await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2) + "\n", "utf8"); }
async function findAll(genre) { const items = await readAll(); return genre === undefined ? items : items.filter(m => m.genre.toLowerCase() === genre.toLowerCase()); }
async function findById(id) { return (await readAll()).find(m => m.id === id) || null; }
async function create(input) { const items = await readAll(); const now = new Date().toISOString(); const movie = {...pickFields(input), title:input.title.trim(), genre:input.genre.trim(), id:randomUUID(), createdAt:now, updatedAt:now}; items.push(movie); await writeAll(items); return movie; }
async function update(id,input) { const items=await readAll(); const i=items.findIndex(m=>m.id===id); if(i<0)return null; const fields=pickFields(input); const movie={...items[i],...fields,...(typeof fields.title==="string"?{title:fields.title.trim()}:{}),...(typeof fields.genre==="string"?{genre:fields.genre.trim()}:{}),updatedAt:new Date().toISOString()}; items[i]=movie; await writeAll(items); return movie; }
async function remove(id) { const items=await readAll(); const i=items.findIndex(m=>m.id===id); if(i<0)return false; items.splice(i,1); await writeAll(items); return true; }
module.exports={validateMovie,findAll,findById,create,update,remove};
