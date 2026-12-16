// =====================================================================
//  YOUR CARS live in  src/data/cars.json
//
//  Easiest way to manage them: open  /admin  on your website
//  (for example https://your-site.vercel.app/admin), pick the photos,
//  fill in the form and press Publish.
//
//  You can also edit cars.json by hand. Rules:
//  - Every car needs a different "id". Never change an id once it is live.
//  - price and mileage are plain numbers (285000, not "N$285,000").
//  - "images": ["/cars/file.jpg"]. The first photo is the main one.
//  - status: "available", "reserved", "sold" or "unavailable".
//    Sold and unavailable cars are hidden from the lists.
//  - Use double quotes " " and no comma after the last item in a list.
//  - Run  npm run check  to find mistakes.
// =====================================================================
import data from './cars.json';

export const cars = data;
