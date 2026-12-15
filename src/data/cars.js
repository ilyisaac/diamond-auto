// =====================================================================
//  YOUR CARS. This is the only file you edit to add, change or sell a car.
// =====================================================================
//
//  TO ADD A CAR
//  1. Put its photos in the folder  public/cars/
//  2. Copy one whole block below, from  {  to  },
//  3. Paste it at the top of the list and change the details
//  4. Save
//
//  RULES
//  - id:      must be different for every car (car-009, car-010, ...).
//             Never reuse or change an id: buyers' links contain it.
//  - price:   numbers only. 285000, not "N$285,000"
//  - mileage: numbers only, in km
//  - images:  "/cars/filename.jpg". Capital letters must match exactly.
//             The first photo is the main one.
//  - status:  "available"    shown on the site
//             "reserved"     shown with a Reserved label
//             "sold"         hidden from the lists
//             "unavailable"  hidden from the lists
//  - featured: true puts it in "Featured cars" on the homepage
//  - added:    date you listed it, "YYYY-MM-DD" (used for "Newest")
//
//  Keep the quotes " " and the commas at the end of each line.
// =====================================================================

export const cars = [
  {
    id: 'car-007',
    make: 'Audi',
    model: 'S7',
    year: 2017,
    price: 285000,
    negotiable: true,          // shows "Negotiable" next to the price
    mileage: 129000,
    transmission: 'Automatic',
    fuel: 'Petrol',
    engine: '4.0L V8 biturbo',
    location: 'Windhoek',      // where the buyer can view it
    images: [
      '/cars/audi-s7-2017-side.jpg',
      '/cars/audi-s7-2017-front.jpg',
      '/cars/audi-s7-2017-interior.jpg',
    ],
    description: 'Local 2017 Audi S7 with a V8 biturbo engine and automatic transmission. Black exterior, light leather seats. Price is negotiable.',
    status: 'available',
    featured: true,
    added: '2026-12-14',
  },

{
    id: 'car-008',
    make: 'Volkswagen',
    model: 'Golf 7 TSI',
    year: 2014,
    price: 99900,
    negotiable: false,          // shows "Negotiable" next to the price
    mileage: 120000,
    transmission: 'Manual',
    fuel: 'Petrol',
    engine: 'N/A',
    location: 'Windhoek',      // where the buyer can view it
    images: [
      '/cars/vw-golf-7-tsi-2014-side.jpg',
      '/cars/vw-golf-7-tsi-2014-front.jpg',
      '/cars/vw-golf-7-tsi-2014-seats.jpg',
      '/cars/vw-golf-7-tsi-2014-interior.jpg',
    ],
    description: '2014 VW Golf 7 TSI MANUAL, 6 Speed Manual transmission, Aircon, Steering buttons',
    status: 'available',
    featured: true,
    added: '2026-12-15',
  },

 
];
