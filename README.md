# Blog

A React-based blog that renders markdown files as posts.

## Structure

- `posts/` - Markdown blog posts (filename format: `YYYY-MM-DD-title.md`)
- `src/components/` - React components
- `src/App.jsx` - Main app with routing

## Adding Posts

1. Create a new `.md` file in `posts/`
2. Use format: `YYYY-MM-DD-your-title.md`
3. Start with an H1 (`# Title`) — it becomes the post title
4. The date in the filename is used for sorting

## Running

```bash
npm run dev
```

## Building

```bash
npm run build
```
