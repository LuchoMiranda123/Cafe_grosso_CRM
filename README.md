# Cafe Grosso CRM — ATC Atención al Cliente

Demo visual tipo SaaS de una plataforma de atención al cliente para cafeterías y restaurantes. Construido con HTML, Tailwind CSS y JavaScript vanilla. Desplegable directamente en GitHub Pages.

## Vista previa

> Dashboard integrado con bandeja de entrada, chat en tiempo real simulado, panel CRM y trazabilidad de leads.

## Tecnologías

- HTML5
- [Tailwind CSS](https://tailwindcss.com/) via CDN
- JavaScript Vanilla (sin frameworks)

## Estructura del proyecto

```
Cafe_grosso/
├── index.html          # Entrada principal
├── css/
│   └── styles.css      # Estilos personalizados y responsive
└── js/
    ├── data.js         # Datos mock del negocio
    ├── render.js       # Funciones de renderizado del DOM
    └── app.js          # Lógica de la aplicación y eventos
```

## Funcionalidades

- **Bandeja de entrada integrada** con 5 conversaciones simuladas
- **Chat diferenciado** por tipo de remitente: cliente, agente IA y asesor humano
- **Escalamiento automático** con notificación visual cuando la IA detecta pago o pedido grande
- **Panel CRM** con estado del lead, etiquetas extraídas por IA, responsable y trazabilidad
- **Toggle de agente** para pausar/reactivar la IA con cambio visual en toda la UI
- **KPIs** en tiempo real: conversaciones, leads, escalados y tiempo de respuesta
- **Diseño responsive**: columna única en mobile con nav inferior, 3 columnas en desktop
- **Sidebar** tipo drawer en mobile con overlay

## Cómo usar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/LuchoMiranda123/Cafe_grosso_CRM.git
   ```
2. Abre `index.html` en tu navegador — no requiere servidor ni dependencias.

## GitHub Pages

Este proyecto está optimizado para GitHub Pages. Para desplegarlo:

1. Ve a **Settings → Pages** en el repositorio.
2. Selecciona la rama `main` y la carpeta raíz `/`.
3. Guarda y espera unos segundos — la URL quedará disponible en esa misma sección.

## Contexto del negocio

Cafetería argentina en Perú con catálogo de +200 productos (medialunas, empanadas, cafés, combos, desayunos, etc.). Sin delivery propio — la IA orienta a Rappi/PedidosYa o recojo en tienda.

## Escenarios demo incluidos

| # | Cliente | Situación |
|---|---------|-----------|
| 1 | Juan Pérez | Consulta de horarios y ubicación → resuelta por IA |
| 2 | María Gómez | Disponibilidad de productos y combos → en curso |
| 3 | Carlos Ruiz | Delivery → orientado a app de terceros |
| 4 | Empresa X (Ana) | Pedido corporativo → escalado a asesor humano |
| 5 | Luis Torres | Confirmación de pago → escalado a caja |

---

Desarrollado como MVP comercial para demostración a clientes del rubro gastronómico.
