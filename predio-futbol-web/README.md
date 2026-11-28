# Sitio web para predio deportivo

Proyecto inicial desarrollado con **Next.js + React + TypeScript** y estilos CSS propios.

## Requisitos
- Node.js 20.9 o superior
- npm

## Cómo ejecutarlo

1. Descomprimí el proyecto.
2. Abrí una terminal dentro de la carpeta `predio-futbol-web`.
3. Instalá las dependencias:

   ```bash
   npm install
   ```

4. Iniciá el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrí http://localhost:3000

Para compilar la versión de producción:

```bash
npm run build
npm run start
```

## Secciones incluidas

1. Presentación del predio.
2. Torneos Apertura, Clausura y Verano.
3. Alquiler de canchas de futsal, vóley y hockey, carrusel y formulario.
4. Escuela formativa y consulta de inscripción.
5. Contacto y redes sociales.

## Datos que tenés que reemplazar

Buscá en `app/page.tsx` los textos provisionales:
- `NOMBRE DEL PREDIO`
- Dirección y ciudad.
- Enlace de Instagram y Facebook.
- Número de WhatsApp en el enlace `https://wa.me/5490000000000`.
- Información, categorías y fechas oficiales de torneos.
- Horarios, precios y dimensiones de canchas.
- Edades, categorías y horarios de la escuela.

Las imágenes están enlazadas desde Unsplash y requieren conexión a internet. Podés reemplazarlas por fotografías reales del predio.

## Formularios: estado actual

Los formularios validan los campos requeridos y muestran una confirmación visual de demostración. **Todavía no envían ni guardan datos**: para recibir reservas e inscripciones hay que conectarlos a una API/backend, base de datos o servicio de formularios. La confirmación en pantalla lo aclara al visitante.

## Próximas mejoras recomendadas

- Crear API Route Handlers para recibir los formularios.
- Enviar notificaciones al WhatsApp o correo del administrador.
- Agregar panel privado para administrar torneos y contenido.
- Incorporar disponibilidad real de canchas y confirmación de reservas.
- Reemplazar las fotografías de muestra por imágenes autorizadas del predio.
