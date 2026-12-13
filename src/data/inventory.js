import { cars } from './cars';
import { HIDDEN, slugOf } from './helpers';

export const allCars = cars;
export const listedCars = cars.filter((c) => !HIDDEN.includes(c.status));
export const newestFirst = (list) =>
  [...list].sort((a, b) => (b.added || '').localeCompare(a.added || ''));
// Matches on the id at the end of the link, so old links survive a name correction.
export const findCar = (slug = '') =>
  cars.find((c) => slug === slugOf(c)) || cars.find((c) => slug.endsWith(`-${c.id}`));
