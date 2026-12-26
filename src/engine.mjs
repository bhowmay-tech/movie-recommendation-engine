export const CATALOG = [
  { id: 1, title: 'Interstellar', year: 2014, rating: 8.7, director: 'Christopher Nolan', genres: ['Sci-Fi','Drama','Adventure'], tags: ['space','time','emotional','epic'] },
  { id: 2, title: 'Inception', year: 2010, rating: 8.8, director: 'Christopher Nolan', genres: ['Sci-Fi','Thriller','Action'], tags: ['mindbending','dreams','heist','epic'] },
  { id: 3, title: 'Dune: Part Two', year: 2024, rating: 8.5, director: 'Denis Villeneuve', genres: ['Sci-Fi','Adventure','Drama'], tags: ['desert','epic','politics','immersive'] },
  { id: 4, title: 'Blade Runner 2049', year: 2017, rating: 8.0, director: 'Denis Villeneuve', genres: ['Sci-Fi','Mystery','Drama'], tags: ['cyberpunk','atmospheric','ai','noir'] },
  { id: 5, title: 'Arrival', year: 2016, rating: 7.9, director: 'Denis Villeneuve', genres: ['Sci-Fi','Drama','Mystery'], tags: ['time','emotional','language','thoughtful'] },
  { id: 6, title: 'Ex Machina', year: 2014, rating: 7.7, director: 'Alex Garland', genres: ['Sci-Fi','Thriller','Drama'], tags: ['ai','minimal','tense','mindbending'] },
  { id: 7, title: 'The Dark Knight', year: 2008, rating: 9.0, director: 'Christopher Nolan', genres: ['Action','Crime','Drama'], tags: ['dark','epic','hero','thrilling'] },
  { id: 8, title: 'Ford v Ferrari', year: 2019, rating: 8.1, director: 'James Mangold', genres: ['Drama','Action','Biography'], tags: ['cars','engineering','rivalry','inspiring'] },
  { id: 9, title: 'Rush', year: 2013, rating: 8.1, director: 'Ron Howard', genres: ['Drama','Action','Biography'], tags: ['cars','racing','rivalry','intense'] },
  { id: 10, title: 'Oppenheimer', year: 2023, rating: 8.3, director: 'Christopher Nolan', genres: ['Biography','Drama','History'], tags: ['science','intense','thoughtful','epic'] },
  { id: 11, title: 'The Social Network', year: 2010, rating: 7.8, director: 'David Fincher', genres: ['Biography','Drama'], tags: ['startup','tech','ambition','sharp'] },
  { id: 12, title: 'Her', year: 2013, rating: 8.0, director: 'Spike Jonze', genres: ['Sci-Fi','Romance','Drama'], tags: ['ai','emotional','atmospheric','future'] },
  { id: 13, title: 'Mad Max: Fury Road', year: 2015, rating: 8.1, director: 'George Miller', genres: ['Action','Adventure','Sci-Fi'], tags: ['cars','desert','intense','visual'] },
  { id: 14, title: 'The Martian', year: 2015, rating: 8.0, director: 'Ridley Scott', genres: ['Sci-Fi','Adventure','Drama'], tags: ['space','science','engineering','optimistic'] },
  { id: 15, title: 'Gravity', year: 2013, rating: 7.7, director: 'Alfonso Cuaron', genres: ['Sci-Fi','Thriller','Drama'], tags: ['space','survival','immersive','tense'] },
  { id: 16, title: 'Tenet', year: 2020, rating: 7.3, director: 'Christopher Nolan', genres: ['Sci-Fi','Action','Thriller'], tags: ['time','mindbending','espionage','epic'] },
  { id: 17, title: 'Parasite', year: 2019, rating: 8.5, director: 'Bong Joon-ho', genres: ['Thriller','Drama','Comedy'], tags: ['sharp','social','twist','dark'] },
  { id: 18, title: 'Whiplash', year: 2014, rating: 8.5, director: 'Damien Chazelle', genres: ['Drama','Music'], tags: ['intense','ambition','craft','inspiring'] },
  { id: 19, title: 'Gran Turismo', year: 2023, rating: 7.1, director: 'Neill Blomkamp', genres: ['Action','Drama','Sport'], tags: ['cars','racing','inspiring','tech'] },
  { id: 20, title: 'RRR', year: 2022, rating: 7.8, director: 'S. S. Rajamouli', genres: ['Action','Drama','Adventure'], tags: ['epic','brotherhood','visual','inspiring'] },
  { id: 21, title: 'Kalki 2898 AD', year: 2024, rating: 7.0, director: 'Nag Ashwin', genres: ['Sci-Fi','Action','Adventure'], tags: ['future','mythology','epic','desert'] },
  { id: 22, title: 'The Imitation Game', year: 2014, rating: 8.0, director: 'Morten Tyldum', genres: ['Biography','Drama','History'], tags: ['science','ai','code','inspiring'] },
  { id: 23, title: 'Moneyball', year: 2011, rating: 7.6, director: 'Bennett Miller', genres: ['Biography','Drama','Sport'], tags: ['data','strategy','ambition','sharp'] },
  { id: 24, title: 'Drive', year: 2011, rating: 7.8, director: 'Nicolas Winding Refn', genres: ['Crime','Drama','Thriller'], tags: ['cars','noir','atmospheric','minimal'] },
];
function featMap(m) {
  const map = new Map();
  for (const g of m.genres) map.set('g:' + g.toLowerCase(), 2.0);
  for (const t of m.tags) map.set('t:' + t.toLowerCase(), 1.6);
  map.set('d:' + m.director.toLowerCase(), 1.8);
  return map;
}
function cosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (const [k, v] of a) { na += v * v; if (b.has(k)) dot += v * b.get(k); }
  for (const v of b.values()) nb += v * v;
  return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
}
export function recommend({ movieId, mood = '', genre = '', limit = 6 }) {
  const base = CATALOG.find((m) => m.id === Number(movieId)) || CATALOG[0];
  const baseVec = featMap(base);
  if (mood) mood.toLowerCase().split(/[\s,]+/).filter(Boolean).forEach((t) => baseVec.set('t:' + t, 2.2));
  return CATALOG
    .filter((m) => m.id !== base.id && (!genre || m.genres.some((g) => g.toLowerCase() === genre.toLowerCase())))
    .map((m) => {
      const vec = featMap(m);
      const sim = cosine(baseVec, vec);
      const shared = [...m.genres.filter((g) => base.genres.includes(g)), ...m.tags.filter((t) => base.tags.includes(t) || mood.toLowerCase().includes(t))];
      return { ...m, matchPct: Math.min(99, Math.round(sim * 100 + m.rating * 1.6)), reasons: [...new Set(shared)].slice(0, 4) };
    })
    .sort((a, b) => b.matchPct - a.matchPct)
    .slice(0, limit);
}