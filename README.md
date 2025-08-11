# 🍰 Zenda – Tienda Online de Postres Saludables

Plataforma web moderna y responsive para **Zenda**, una marca de repostería saludable que ofrece postres gourmet sin azúcar, con opciones **sin gluten, veganas y keto**, elaborados con ingredientes reales y de alta calidad.

El sitio está desarrollado en **React + Vite + TailwindCSS**, optimizado para SEO, con un catálogo interactivo, filtros por etiquetas dietéticas y un sistema de pedidos vía WhatsApp.

---

## 📸 Capturas de Pantalla

> _(Reemplazar las imágenes de ejemplo con capturas reales del proyecto)_

![Home Page](docs/screenshots/home.png)
![Catálogo](docs/screenshots/catalog.png)
![Detalle de Producto](docs/screenshots/product.png)

---

## 📑 Tabla de Contenido

1. [Características](#-características)
2. [Tecnologías](#-tecnologías)
3. [Requisitos Previos](#-requisitos-previos)
4. [Instalación y Ejecución](#-instalación-y-ejecución)
5. [Estructura del Proyecto](#-estructura-del-proyecto)
6. [Personalización](#-personalización)
7. [Mejoras Futuras](#-mejoras-futuras)
8. [Cómo Contribuir](#-cómo-contribuir)
9. [Licencia](#-licencia)

---

## ✨ Características

-   **Hero slideshow interactivo** en la página principal, inspirado en _Repostería El Portal_, con llamadas a la acción y transiciones automáticas.
-   **Catálogo de productos** con filtros por categoría y etiquetas dietéticas (_sin azúcar, sin gluten, vegano, keto_).
-   **Pedido rápido por WhatsApp** con mensaje prellenado.
-   **Páginas legales** (Privacidad, Términos y Envíos) para SEO y cumplimiento normativo.
-   **Diseño responsive** y accesible, adaptable a móviles, tablets y escritorio.
-   **Integración con Instagram** para mostrar las últimas publicaciones.
-   **Optimización SEO** con `react-helmet-async`.

---

## 🛠 Tecnologías

-   **Frontend:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
-   **Estilos:** [TailwindCSS](https://tailwindcss.com/)
-   **Ruteo:** [React Router DOM](https://reactrouter.com/)
-   **SEO:** [react-helmet-async](https://github.com/staylor/react-helmet-async)
-   **Gestión de estado:** Context API (carrito y datos)
-   **Assets:** Carpeta `/public` con imágenes optimizadas

---

## 📋 Requisitos Previos

-   Node.js >= 18
-   npm o yarn instalado
-   Editor de código (recomendado: VS Code)

---

## 🚀 Instalación y Ejecución

1. **Clonar el repositorio**

    ```bash
    git clone https://github.com/usuario/zenda.git
    cd zenda
    ```

2. **Instalar dependencias**

    ```bash
    npm install
    # o
    yarn install
    ```

3. **Ejecutar en desarrollo**

    ```bash
    npm run dev
    # o
    yarn dev
    ```

4. **Generar build de producción**
    ```bash
    npm run build
    ```

---

## 📂 Estructura del Proyecto

```
zenda/
├── public/              # Imágenes y assets optimizados
├── src/
│   ├── components/      # Componentes reutilizables (Header, Footer, HeroSlideshow, ProductCard, etc.)
│   ├── pages/           # Páginas principales (Home, Products, About, Contact, etc.)
│   ├── data/            # Datos estáticos (productos, testimonios)
│   ├── context/         # Context API para carrito y datos
│   ├── App.jsx          # Configuración principal de rutas
│   └── main.jsx         # Punto de entrada de la aplicación
├── package.json
└── README.md
```

---

## 🎨 Personalización

-   **Contenido:** Editar textos e información en `/src/data/` y las páginas dentro de `/src/pages/`.
-   **Imágenes:** Reemplazar las existentes en `/public/` con versiones optimizadas (formato `.webp` recomendado).
-   **Colores y tipografía:** Ajustar el tema en `tailwind.config.js`.

---

## 🔮 Mejoras Futuras

-   Implementar **carrito de compras con pago en línea**.
-   Sistema de **suscripciones** para entregas semanales/mensuales.
-   **Blog de recetas saludables** con integración a la tienda.
-   Integración con **pasarelas de pago locales**.
-   Panel de administración para gestión de productos.

---

## 🤝 Cómo Contribuir

1. Haz un fork del repositorio.
2. Crea una nueva rama (`git checkout -b feature/nueva-funcionalidad`).
3. Realiza tus cambios y haz commit (`git commit -m 'Descripción de cambios'`).
4. Sube la rama (`git push origin feature/nueva-funcionalidad`).
5. Abre un Pull Request.

---

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**.  
Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

**Propuesta de valor:** _"Disfruta lo dulce sin culpa. Postres gourmet, sin azúcar y saludables."_
