# Sabor Urbano Web

¡Bienvenido a Sabor Urbano! Un sitio web elegante y funcional para un restaurante de cocina fusión que combina lo mejor de la gastronomía urbana con un toque gourmet.

## Descripción

Este proyecto es una aplicación web full-stack que presenta la página de un restaurante moderno. Incluye secciones para el menú, galería de fotos, reseñas, contacto y reservas. El frontend está construido con React y Vite, y el backend con Node.js y Express.

## Tecnologías Utilizadas

- **Frontend:**
  - React
  - Vite
  - TypeScript
  - Tailwind CSS
- **Backend:**
  - Node.js
  - Express
  - TypeScript
  - Drizzle ORM
- **Base de Datos:**
  - Neon (Postgres serverless)

## Cómo Empezar

Sigue estos pasos para levantar el proyecto en tu entorno local.

### Prerrequisitos

Asegúrate de tener Node.js instalado en tu sistema.

### Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/JorgeAymar/Web_Sabores_Urbanos.git
   ```
2. Navega al directorio del proyecto:
   ```bash
   cd Web_Sabores_Urbanos
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```

### Ejecución en Desarrollo

Para correr el proyecto en modo de desarrollo, necesitarás dos terminales.

1. En la primera terminal, inicia el servidor de desarrollo del backend:
   ```bash
   npm run dev
   ```
2. En la segunda terminal, inicia el cliente de desarrollo del frontend:
   ```bash
   npm run dev:client
   ```

El cliente estará disponible en `http://localhost:5001` (o un puerto cercano si el 5001 está ocupado) y el servidor en el puerto `5002`.

### Build de Producción

Para compilar el proyecto para producción, ejecuta:
```bash
npm run build
```

Esto generará una carpeta `dist` con los archivos optimizados.

### Iniciar en Producción

Para iniciar la aplicación en modo de producción, después de haberla compilado:
```bash
npm run start
```
