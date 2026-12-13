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
    id: 'car-001',
    make: 'Toyota',
    model: 'Hilux',
    year: 2019,
    price: 285000,
    mileage: 85000,
    transmission: 'Automatic',
    fuel: 'Diesel',
    engine: '2.8L',
    images: ['/cars/sample-pickup-1.jpg', '/cars/sample-pickup-2.jpg'],
    description: 'Sample listing. Replace with the real description from the dealer.',
    status: 'available',
    featured: true,
    added: '2026-12-12',
  },
  {
    id: 'car-002',
    make: 'Volkswagen',
    model: 'Polo',
    year: 2021,
    price: 189000,
    mileage: 42000,
    transmission: 'Manual',
    fuel: 'Petrol',
    engine: '1.0L',
    images: ['/cars/sample-hatch-1.jpg', '/cars/sample-hatch-2.jpg'],
    description: 'Sample listing. Replace with the real description from the dealer.',
    status: 'available',
    featured: true,
    added: '2026-12-11',
  },
  {
    id: 'car-003',
    make: 'BMW',
    model: '320i',
    year: 2018,
    price: 245000,
    mileage: 97000,
    transmission: 'Automatic',
    fuel: 'Petrol',
    engine: '2.0L',
    images: ['/cars/sample-sedan-1.jpg', '/cars/sample-sedan-2.jpg'],
    description: 'Sample listing. Replace with the real description from the dealer.',
    status: 'available',
    featured: true,
    added: '2026-12-09',
  },
  {
    id: 'car-004',
    make: 'Toyota',
    model: 'Fortuner',
    year: 2020,
    price: 420000,
    mileage: 68000,
    transmission: 'Automatic',
    fuel: 'Diesel',
    engine: '2.4L',
    images: ['/cars/sample-suv-1.jpg'],
    description: 'Sample listing. Replace with the real description from the dealer.',
    status: 'reserved',
    featured: false,
    added: '2026-12-08',
  },
  {
    id: 'car-005',
    make: 'Ford',
    model: 'Ranger',
    year: 2017,
    price: 230000,
    mileage: 132000,
    transmission: 'Manual',
    fuel: 'Diesel',
    engine: '2.2L',
    images: [], // no photos yet: the site shows "Photo coming soon"
    description: 'Sample listing. Replace with the real description from the dealer.',
    status: 'available',
    featured: false,
    added: '2026-12-05',
  },
  {
    id: 'car-006',
    make: 'Nissan',
    model: 'NP200',
    year: 2020,
    price: 145000,
    mileage: 76000,
    transmission: 'Manual',
    fuel: 'Petrol',
    engine: '1.6L',
    images: ['/cars/sample-pickup-2.jpg'],
    description: 'Sample listing marked sold, so it does not appear in the lists.',
    status: 'sold',
    featured: false,
    added: '2026-11-28',
  },
];
