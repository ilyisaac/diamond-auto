// Small shared functions. You should not need to edit this file.
export const HIDDEN = ['sold', 'unavailable'];

export const carName = (c) => `${c.make} ${c.model}`;
export const slugOf = (c) =>
  `${c.make}-${c.model}-${c.year}`.toLowerCase().replace(/[^a-z0-9]+/g, '-') + `-${c.id}`;
export const carPath = (c) => `/vehicles/${slugOf(c)}`;

const withCommas = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const money = (n) => `N$${withCommas(n)}`;
export const km = (n) => `${withCommas(n)} km`;
