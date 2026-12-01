import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function formatMenu(savedResponse) {
  const records = savedResponse?.result;
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error('The response contains no menu records.');
  }

  return records.map(record => {
    const date = record?.strMenuForDate;
    const recipes = record?.menuRecipes;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        typeof recipes !== 'string') {
      throw new Error('A menu record is missing its service date or recipe list.');
    }
    const dishes = [...new Set(recipes.split(',').map(dish => dish.trim()).filter(Boolean))];
    if (dishes.length === 0) throw new Error('A menu record contains no dishes.');
    return [date, ...dishes.map(dish => '- ' + dish)].join('\n');
  }).join('\n\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const file = process.argv[2] ?? new URL('../servo-lunch-1day.json', import.meta.url);
  try {
    console.log(formatMenu(JSON.parse(await readFile(file, 'utf8'))));
  } catch (error) {
    console.error('Could not preview menu:', error.message);
    process.exitCode = 1;
  }
}
