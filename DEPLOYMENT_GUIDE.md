# ShopForge — Capstone Project Guide

## What's been built

ShopForge is a production-ready e-commerce product catalog built with React 18, React Router 6, and Vite. It demonstrates every layer of professional frontend architecture.

---

## Project structure

```
shopforge/
├── index.html                    # Entry HTML — minimal, semantic
├── vite.config.js                # Build config: compression, chunking, aliases
├── vercel.json                   # Vercel deployment (SPA rewrite + cache headers)
├── netlify.toml                  # Netlify alternative
├── package.json
└── src/
    ├── main.jsx                  # App bootstrap — providers wrap the tree
    ├── App.jsx                   # Route map — all routes with lazy loading
    ├── assets/css/
    │   └── index.css             # Design tokens + global reset
    ├── context/
    │   ├── CartContext.jsx        # Cart state (useReducer + localStorage)
    │   └── FilterContext.jsx      # Catalog filter state
    ├── hooks/
    │   ├── useDebounce.js        # Delay search until typing stops
    │   └── useDocumentTitle.js   # Per-page browser tab titles
    ├── utils/
    │   └── products.js           # Data layer: catalog, filter, sort utilities
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.jsx        # Shell: sticky nav + footer
    │   │   └── Layout.module.css
    │   ├── product/
    │   │   ├── ProductCard.jsx   # Reusable catalog card
    │   │   └── ProductCard.module.css
    │   └── ui/
    │       ├── LoadingSpinner.jsx # Suspense fallback
    │       └── LoadingSpinner.module.css
    └── pages/
        ├── Home.jsx              # Landing — hero, featured, CTA
        ├── Catalog.jsx           # Grid with sidebar filters + search
        ├── ProductDetail.jsx     # Full product page with gallery
        ├── Cart.jsx              # Cart with quantity controls + summary
        ├── Checkout.jsx          # Checkout form + order confirmation
        └── NotFound.jsx          # 404 page
```

---

## Architecture decisions

### State management
Two React contexts handle global state — no Redux needed at this scale.

- **CartContext** uses `useReducer` for predictable cart mutations. State persists to `localStorage` via `useEffect`, so the cart survives page refreshes.
- **FilterContext** manages catalog filters (category, sort, search) without prop-drilling across the sidebar and grid.

### Routing
React Router 6 with `<Routes>` nested inside the persistent `<Layout>`. Every page is lazy-loaded with `React.lazy()` + `<Suspense>`, so each route is its own code-split chunk — the user only downloads what they navigate to.

```
/                → Home.jsx
/catalog         → Catalog.jsx
/catalog/:cat    → Catalog.jsx (category pre-selected via useParams)
/product/:id     → ProductDetail.jsx
/cart            → Cart.jsx
/checkout        → Checkout.jsx
*                → NotFound.jsx
```

### Performance optimizations
1. **Code splitting** — vendor (React/ReactDOM), router, and each page are separate chunks. Cached independently.
2. **Compression** — Vite builds gzip + Brotli versions of every asset. Servers serve the smallest available.
3. **Content-hash filenames** — `main-a3f92b.js` means browsers cache forever; new deploys bust the cache automatically.
4. **Image optimization** — all `<img>` tags use `loading="lazy"` and `decoding="async"`. Layout shift prevented with explicit `width`/`height`.
5. **Debounced search** — `useDebounce(300ms)` prevents re-filtering on every keystroke.
6. **CSS Modules** — zero risk of class name collisions; dead styles tree-shaken at build time.

---

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (hot module replacement enabled)
npm run dev
# → http://localhost:3000

# 3. Preview the production build locally
npm run build && npm run preview
# → http://localhost:4173
```

---

## Deploy to Vercel (recommended — 3 minutes)

**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel
# Follow prompts: Framework = Vite, root = ./shopforge
# Output dir = dist (auto-detected)
```

**Option B — GitHub integration**
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo → Vercel detects Vite automatically
4. Click Deploy

The `vercel.json` included handles:
- SPA rewrite (`/*` → `/index.html`) so React Router links work on direct load
- Long-term cache headers for hashed assets (`/assets/*`)
- Security headers (X-Content-Type-Options, X-Frame-Options, etc.)

---

## Deploy to Netlify

**Option A — Netlify CLI**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Option B — Drag and drop**
1. `npm run build` → generates `dist/`
2. Go to https://app.netlify.com/drop
3. Drag the `dist/` folder into the browser

The `netlify.toml` handles the SPA redirect and cache headers automatically.

---

## Deploy to Render

1. Create a new **Static Site** at https://dashboard.render.com
2. Connect your GitHub repo
3. Set:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Add a rewrite rule: `Source = /*`, `Destination = /index.html`

---

## Build output analysis

After `npm run build`, Vite reports chunk sizes. Typical output:

```
dist/assets/js/vendor-[hash].js     ~140 kB (gzip: ~45 kB)
dist/assets/js/router-[hash].js     ~25 kB  (gzip: ~9 kB)
dist/assets/js/Home-[hash].js       ~4 kB
dist/assets/js/Catalog-[hash].js    ~6 kB
dist/assets/js/ProductDetail-[hash].js  ~5 kB
dist/assets/js/Cart-[hash].js       ~5 kB
dist/assets/js/Checkout-[hash].js   ~5 kB
```

First load JS (vendor + router + initial page) ≈ **55 kB gzipped** — well within the 100 kB budget recommended for fast first interaction.

---

## Extending the project

### Add a real backend
Replace `src/utils/products.js` with API calls. The `filterProducts()` function can move server-side; the contexts stay the same.

```js
// Before (static)
import { PRODUCTS } from '@utils/products.js'

// After (API)
const { data: products } = useSWR('/api/products', fetcher)
```

### Add authentication
Wrap protected routes (checkout) with an `<AuthGuard>` component that redirects to `/login` if no session is found.

### Add a CMS
Point the product data at a headless CMS (Contentful, Sanity, or Hygraph). The data shape in `products.js` matches what these return with minimal transformation.

### Add a payment provider
The Checkout form is ready to wire to Stripe Elements — replace the demo banner with `<CardElement>` and call `stripe.confirmPayment()` on submit.

---

## Key skills demonstrated

| Skill | Where |
|---|---|
| Modular component architecture | `src/components/` — layout, product, ui separated |
| Context API + useReducer | `CartContext.jsx`, `FilterContext.jsx` |
| Client-side routing | `App.jsx` — nested routes, params, 404 |
| Code splitting | `React.lazy()` + `<Suspense>` on every page |
| Custom hooks | `useDebounce`, `useDocumentTitle` |
| CSS Modules | Every component has a co-located `.module.css` |
| Performance | Lazy images, debounced input, compressed assets |
| Accessibility | Skip link, ARIA labels, `aria-live`, focus management |
| Deployment config | `vercel.json`, `netlify.toml` — SPA rewrites + caching |
| Design system | CSS custom properties token system in `index.css` |
