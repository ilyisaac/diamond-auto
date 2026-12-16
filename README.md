# Diamond Auto Dealership website

## Run it on your computer
1. Install Node.js (LTS version, 22 or newer) from nodejs.org.
2. Unzip the project, open a terminal inside the `diamond-auto` folder.
3. Type `npm install` (first time only), then `npm run dev`.
4. Open the address it shows, usually http://localhost:5173

## Manage cars from your phone or computer (recommended)
Open `https://YOUR-SITE.vercel.app/admin`.

**First time only** (about 3 minutes): the page shows how to create a GitHub token. Choose only the
`diamond-auto` repository and give it "Contents: Read and write". Paste the token and press Connect.
It is saved in that browser only. Do this once on each device you use.

Then:
- **Add a car:** Add a car, choose the photos, fill in the form, Publish.
- **Edit a car:** Edit, change anything, add or remove photos, move the main photo first, Publish.
- **Sold or reserved:** change the Status box on the car. Sold cars leave the lists.
- **Delete:** removes the car and its photos. Prefer "Sold" so old links still work.

Every Publish saves to GitHub and Vercel updates the site about a minute later.
Photos are shrunk automatically.

If you also edit in VS Code, press **Sync Changes** (pull) before you start, so you have the cars
added from the admin page.

## Edit cars by hand (VS Code)
Cars live in `src/data/cars.json`. Photos go in `public/cars/`.
1. Copy a car block from `{` to `},`, paste it, and change the details and a NEW `id`.
2. Keep the double quotes, and no comma after the last item.
3. Run `npm run check` to catch mistakes.

## Change a price, description or photos
Use the admin page, or edit that car in `cars.json`. Prices are plain numbers: `"price": 275000,`

## Mark a car as sold
Admin page: set Status to Sold. By hand: `"status": "sold"`.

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
      cars.json      YOUR CARS (the admin page edits this)
      cars.js        reads cars.json
      config.js      YOUR BUSINESS DETAILS
      helpers.js, inventory.js, whatsapp.js
    components/      header/footer, car card, photo, page titles
    pages/           Home, Inventory, CarDetails, Contact, Admin, NotFound
    admin/           GitHub saving and photo shrinking for the admin page
    main.jsx         page addresses
    style.css        colours and layout
  scripts/           mistake checker and link-preview pages
  index.html, package.json, vite.config.js, vercel.json
```

## Later
Cars are read through `src/data/inventory.js`, so a database can replace
`cars.json` later (the link-preview script would need the same change).
