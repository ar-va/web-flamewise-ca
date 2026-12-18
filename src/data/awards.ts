// The studio's convention awards (user 2026-12-18), from the owner's sheet: src/data/awards.csv, columns
// Category,Place,Artist,Convention,Year. To update them, export the sheet as CSV over that file; the build stops on a
// row it can't read, so a broken export never reaches the site.
import csv from './awards.csv?raw';

export interface Award { category: string; place: number; artists: string[]; convention: string; year: number }

// One CSV line into its cells. A sheet export quotes a cell holding a comma or a quote ("a, b"; "say ""hi""").
export const cells = (line: string) => {
  const out = [''];
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && quoted && line[i + 1] === '"') { out[out.length - 1] += '"'; i++; }
    else if (c === '"') quoted = !quoted;
    else if (c === ',' && !quoted) out.push('');
    else out[out.length - 1] += c;
  }
  return out.map((cell) => cell.trim());
};

// The sheet's short names for artists on the site; any other name is shown as written (past artists among them).
const onSite: Record<string, string> = {
  Nemo: 'Andrii Nemo', Bukata: 'Valentyn Bukata', Palena: 'Lena Palena', Prachi: 'Prachi Namazoo',
  'Cat Kat': 'Kateryna Honchar', // @cat_._kat (user 2026-12-18 left this reading standing)
};

export const awards: Award[] = csv.trim().split(/\r?\n/).slice(1).map((line, i) => {
  const [category, place, artist, convention, year] = cells(line);
  const award = {
    category, place: Number(place), convention, year: Number(year),
    artists: artist.split(' & ').map((name) => onSite[name] ?? name), // "Daniel Verdysh & Slava Boevets": a collaboration
  };
  if (!category || ![1, 2, 3].includes(award.place) || !artist || !convention || !(award.year > 2000))
    throw new Error(`src/data/awards.csv, row ${i + 2}: can't read "${line}"`);
  return award;
});
