# Mantine Template (React + Vite)

Plantilla lista para reutilizar en proyectos nuevos con:

- React + TypeScript + Vite
- Mantine (tema claro/oscuro persistente)
- Router con layout (navbar + sidebar + footer)
- i18n ES/EN con persistencia
- Showcases de componentes (Buttons, Cards, Forms, Modals, Feedback, Menu, Transitions, etc.)
- Capa base de API (`fetch`) con errores tipados
- ErrorBoundary global con página de error
- Tests mínimos con Vitest + Testing Library
- Prettier + scripts
- CI (GitHub Actions)

## Scripts

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run test:run
npm run build
npm run format
```

## Tema y customización de componentes

El theme vive en `src/app/theme/theme.ts` y se pasa en `src/main.tsx` a `MantineProvider`.

## i18n (ES/EN)

- Archivos: `src/shared/i18n/locales/en.ts` y `src/shared/i18n/locales/es.ts`
- Hook: `src/shared/i18n/useLanguage.ts`

## Capa de API

Usa `src/shared/api/client.ts`:

- `api.get('/path')`, `api.post('/path', body)`, etc.
- Base URL por env: `VITE_API_BASE_URL`
- Errores: `ApiError`

## Estructura recomendada

- `src/app`: rutas, shell/layout, theme
- `src/pages`: páginas
- `src/shared`: utilidades compartidas (api, auth, i18n, ui)
