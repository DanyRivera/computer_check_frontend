# Paleta de Colores — Attendance App

Referencia completa de colores, degradados, superficies, sombras y tipografía utilizados en el proyecto.

---

## 1. Colores base y de marca (`:root`)

Definidos en `app/globals.css`:

| Token | HEX | RGB | Uso principal |
| :--- | :--- | :--- | :--- |
| `--background` | `#f9f9f9` | `rgb(249, 249, 249)` | Fondo general de la aplicación |
| `--foreground` | `#171717` | `rgb(23, 23, 23)` | Texto principal (y secundarios con opacidad) |
| `--primary` | `#2ea7a2` | `rgb(46, 167, 162)` | Color principal (turquesa/teal): CTAs, acentos, toasts de éxito |
| `--secondary` | `#779ee5` | `rgb(119, 158, 229)` | Color secundario (azul lavanda/cielo): acentos y degradados |
| `--danger` | `#d44358` | `rgb(212, 67, 88)` | Peligro, errores y estados pendientes (rojo coral) |

---

## 2. Colores extendidos (degradados y acentos)

Utilizados en botones principales, banners y configuración PWA:

| Nombre / Rol | HEX | RGB | Uso |
| :--- | :--- | :--- | :--- |
| Primary Light | `#35c4bd` | `rgb(53, 196, 189)` | Fin de gradiente en botones primarios (`#2ea7a2` → `#35c4bd`) |
| Brand Midpoint 1 | `#48b8b7` | `rgb(72, 184, 183)` | Punto intermedio en banner de perfil (`#2ea7a2` → `#48b8b7` → `#779ee5`) |
| Brand Midpoint 2 | `#49b8bd` | `rgb(73, 184, 189)` | Punto intermedio en botón de checador (`#2ea7a2` → `#49b8bd` → `#779ee5`) |
| Secondary Light | `#94b6f2` | `rgb(148, 182, 242)` | Fin de gradiente en acciones secundarias (`#779ee5` → `#94b6f2`) |
| Danger Light | `#f06a7b` | `rgb(240, 106, 123)` | Fin de gradiente en acciones de peligro/registro (`#d44358` → `#f06a7b`) |
| PWA Theme Color | `#0789c7` | `rgb(7, 137, 199)` | `theme_color` en `app/manifest.ts` |

---

## 3. Estados semánticos adicionales (Tailwind)

Utilizados para indicar días **pagados** en el historial (`components/history/HistoryDayCard.tsx`):

| Clase Tailwind | Valor | Uso |
| :--- | :--- | :--- |
| `emerald-50` | `#ecfdf5` | Fondo de badge "Pagado" |
| `emerald-500` | `#10b981` | Barra lateral e indicador de punto "Pagado" |
| `emerald-600/15` | `rgba(5, 150, 105, 0.15)` | Borde / ring del badge |
| `emerald-700` | `#047857` | Texto del badge "Pagado" |

---

## 4. Superficies, jerarquía de texto y sombras

### Superficies (glassmorphism suave)
- **Tarjetas / Contenedores:** `#ffffff` con opacidades `70%`, `75%`, `80%`, `85%`, `90%` + `backdrop-blur`.
- **Bordes sobre claro:** `rgba(0, 0, 0, 0.05)` – `rgba(0, 0, 0, 0.08)` o `rgba(255, 255, 255, 0.80)`.

### Jerarquía de texto (sobre fondo claro)
- **Principal:** `#171717` (`100%`)
- **Cuerpo / Subtítulos:** `rgba(23, 23, 23, 0.55)` – `rgba(23, 23, 23, 0.70)`
- **Etiquetas / Metadatos:** `rgba(23, 23, 23, 0.40)` – `rgba(23, 23, 23, 0.45)`
- **Placeholders / Sutil:** `rgba(23, 23, 23, 0.25)` – `rgba(23, 23, 23, 0.35)`

### Sombras características
- **Tarjetas neutras:** `rgba(23, 23, 23, 0.04)` – `rgba(23, 23, 23, 0.06)`
- **Acento turquesa (CTAs / elementos destacados):** `rgba(46, 167, 162, 0.10)` – `rgba(46, 167, 162, 0.38)`
- **Navegación inferior:** `rgba(30, 55, 70, 0.08)`

---

## 5. Variables CSS listas para copiar

```css
:root {
  /* Base */
  --background: #f9f9f9;
  --surface: #ffffff;
  --foreground: #171717;

  /* Marca */
  --primary: #2ea7a2;
  --primary-light: #35c4bd;
  --secondary: #779ee5;
  --secondary-light: #94b6f2;
  --danger: #d44358;
  --danger-light: #f06a7b;

  /* Estados (Pagado / Éxito) */
  --success-bg: #ecfdf5;
  --success: #10b981;
  --success-text: #047857;

  /* Gradientes clave */
  --gradient-primary: linear-gradient(135deg, #2ea7a2, #35c4bd);
  --gradient-brand: linear-gradient(135deg, #2ea7a2, #48b8b7, #779ee5);
  --gradient-secondary: linear-gradient(135deg, #779ee5, #94b6f2);
  --gradient-danger: linear-gradient(135deg, #d44358, #f06a7b);
}
```

---

## 6. Tipografía complementaria

- **Fuente:** `Poppins` (Google Fonts)
- **Pesos:** `400`, `500`, `600`, `700`
