# Integration guide

This version is built around the actual CommonJS `data/apps.js` file.

## 1. Add the catalog module

Place:

```text
data/portfolioCatalog.js
```

beside:

```text
data/apps.js
```

## 2. Update the route that renders the homepage

```js
const apps = require("../data/apps");
const {
  buildPortfolioCatalog,
} = require("../data/portfolioCatalog");

router.get("/", (req, res) => {
  const portfolio = buildPortfolioCatalog(apps);

  res.render("index", {
    ...portfolio,
  });
});
```

Adjust `../data/` for the actual location of the route file.

The returned object contains:

```js
{
  apps,
  featuredSystems,
  archiveDrawers,
  uncategorizedArchive
}
```

The `apps` array is a cloned and corrected presentation model. The original
`data/apps.js` array is not mutated.

## 3. Remove the large catalog block from index.ejs

Delete the current code that defines:

```js
searchableAppText
appMatchesTerms
titleHas
findSystem
featuredSystems
archiveDrawers
matchesDrawer
drawerAssignments
drawerApps
usedDrawerIds
uncategorizedArchive
```

Keep only reusable display helpers:

```ejs
<%
  const list = Array.isArray(apps) ? apps : [];

  const norm = (value) =>
    (value ?? "").toString().trim().toLowerCase();

  const esc = (value) =>
    (value ?? "").toString();

  const slugify = (value) =>
    norm(value)
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
%>
```

## 4. Update the drawer loop

Replace:

```ejs
<%
  const appsInDrawer = drawerApps(drawer);
%>
```

with:

```ejs
<%
  const appsInDrawer = Array.isArray(drawer.apps)
    ? drawer.apps
    : [];
%>
```

## 5. Move homepage CSS

Keep:

```html
<link rel="stylesheet" href="/styles/styles.css" />
```

Add immediately after it:

```html
<link rel="stylesheet" href="/styles/home.css" />
```

Then delete the large inline `<style>` block from `index.ejs`.

## 6. Move homepage JavaScript

Delete the inline scripts for:

- tracking and counters
- category mobile navigation
- sticky navigation
- reading signal
- admin access

Before `</body>`, add:

```html
<script src="/js/cards.js" defer></script>
<script src="/js/home.js" defer></script>
```

Keep the Google Analytics initialization in `<head>`.

## 7. New applications

Every new product should be added to `appAssignments` by exact ID:

```js
"new-app-id": "telemetry-iot",
```

This is intentional. It prevents a new production system from silently landing
in the wrong drawer because of a vague legacy category.

Unassigned products automatically appear in `Additional Systems`.
