# Diamond Auto Dealership website

## Run it on your computer
1. Install Node.js (LTS version, 22 or newer) from nodejs.org.
2. Unzip the project, open a terminal inside the `diamond-auto` folder.
3. Type `npm install` (first time only), then `npm run dev`.
4. Open the address it shows, usually http://localhost:5173

## Add a car
1. Copy the photos into `public/cars/`. Use simple names: `hilux-2019-1.jpg` (no spaces).
2. Open `src/data/cars.js` in Notepad or VS Code.
3. Copy one block from `{` to `},` and paste it at the top of the list.
4. Give it a NEW `id` (car-007, car-008 ...) and change the details.
5. List the photos: `images: ['/cars/hilux-2019-1.jpg', '/cars/hilux-2019-2.jpg'],`
6. Set `added` to today's date. Save.
7. Run `npm run check`. It tells you about mistakes and missing photos.

Photo tips: landscape shots look best. Keep each under about 300 KB (squoosh.app does this free).
Capital letters matter: `Hilux.JPG` and `hilux.jpg` are different files once online.

## Change a price, description or specification
Edit that car in `cars.js` and save. Prices are plain numbers: `price: 275000,`

## Change photos
Put the new files in `public/cars/` and update the `images` list. The first one is the main photo.
Use new filenames when replacing, so visitors do not see the old cached picture.

## Mark a car as sold
Change `status: 'available'` to `status: 'sold'`. It leaves the lists, and anyone opening its old
link sees that it is sold. Use `'reserved'` while a buyer is finalising.
You can also delete the whole block, but then old links show "Page not found".

## Change business details
Edit `src/data/config.js`: numbers, email, location, hours, web address.

## Before you launch
- [ ] Replace the sample cars and set `showSampleNotice: false`
- [ ] Fill in `location`, `hours` and (optionally) `email`
- [ ] Save a real hero photo as `public/hero.jpg` (replace the drawing)
- [ ] Set `siteUrl` to your live address, so link previews show photos
- [ ] Test both numbers from a phone

## Put it online (Vercel)
1. Create a free account at github.com and a new repository.
2. Upload this project (GitHub Desktop is the easiest way). Do not upload `node_modules` or `dist`.
3. At vercel.com choose Add New, then Project, and import the repository.
4. Vercel detects Vite. Build command `npm run build`, output folder `dist`. Press Deploy.
5. Copy your live address into `siteUrl` in `config.js`, then upload that change.

After that, every change you upload to GitHub goes live automatically.
Vercel's free Hobby plan is for non-commercial use. A business site needs a paid plan, so check
their current terms. Netlify or Cloudflare Pages are alternatives (they need a small change to
the hosting settings file, `vercel.json`).

## Folder structure
```
diamond-auto/
  public/            photos and images
    cars/            car photos
    hero.jpg         homepage picture
    share.jpg        link preview picture
  src/
    data/
      cars.js        YOUR CARS
      config.js      YOUR BUSINESS DETAILS
      helpers.js, inventory.js, whatsapp.js
    components/      header/footer, car card, photo, page titles
    pages/           Home, Inventory, CarDetails, Contact, NotFound
    main.jsx         page addresses
    style.css        colours and layout
  scripts/           mistake checker and link-preview pages
  index.html, package.json, vite.config.js, vercel.json
```

## Later
Cars are read through `src/data/inventory.js`, so a database or admin screen can replace
`cars.js` later (the link-preview script would need the same change).
