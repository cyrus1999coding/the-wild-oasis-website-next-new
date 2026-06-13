# Generating Dynamic Metadata

```tsx
export const metadata: Metadata = {
  title: "Cabin",
};
```

- Instead of exporting this variable `metadata` We cab also expport a function called  
  `generateMetadata`

Grok :
| Thing | What it is | Example | Comes from |
| ---------- | --------------------------- | ------------------ | ---------------- |
| Slug | URL segment | `/cabins/77` | `params.cabinId` |
| cabin.id | Primary key in database | `77` | Supabase |
| cabin.name | Display name / cabin number | `"001"` or `"004"` | Supabase |
