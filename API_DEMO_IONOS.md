# BusAPP Demo: login, API y subida a IONOS

## Acceso de administracion

- URL prevista: `https://damassev.busapp.mimoriregalos.es`
- Usuario demo: `Mar`
- Contrasena demo: `Damas`
- La sesion se guarda solo en el navegador con `localStorage`.

Este acceso es suficiente para una demo privada, pero no debe usarse como seguridad real en produccion.

## API demo entre administracion y movil

La carpeta `api-demo/` contiene una API PHP sencilla para compartir datos entre:

- Administracion: `damassev.busapp.mimoriregalos.es`
- App movil de conductores: `busapp.mimoriregalos.es`

Ruta recomendada en IONOS:

```text
https://damassev.busapp.mimoriregalos.es/api-demo/index.php
```

Lecturas desde la app movil:

```text
GET /api-demo/index.php
GET /api-demo/index.php?resource=assignments
GET /api-demo/index.php?resource=communications
GET /api-demo/index.php?resource=plans
```

Escritura demo desde administracion:

```http
POST /api-demo/index.php
Content-Type: application/json
X-Demo-Key: BusappDemo2026

{
  "resource": "communications",
  "items": []
}
```

Los datos se guardan en `api-demo/data.json`.

## Paso a paso en IONOS

1. Entra en IONOS y abre el producto de hosting del dominio `mimoriregalos.es`.
2. Crea o revisa estos subdominios:
   - `damassev.busapp.mimoriregalos.es` para administracion.
   - `busapp.mimoriregalos.es` para la app movil.
3. Asigna cada subdominio a una carpeta distinta del hosting:
   - `/damassev-busapp/`
   - `/busapp-movil/`
4. Sube esta demo de administracion a `/damassev-busapp/`.
5. Comprueba que `index.html`, `app.js`, `styles.css`, `details.css`, `plan-detail.css`, `assets/` y `api-demo/` quedan dentro de esa carpeta.
6. Abre `https://damassev.busapp.mimoriregalos.es` y entra con `Mar` / `Damas`.
7. Prueba la API abriendo:

```text
https://damassev.busapp.mimoriregalos.es/api-demo/index.php?resource=communications
```

8. En la app movil, configura la lectura demo contra esa URL de API.

## Siguiente conexion recomendada

Cuando tenga acceso al codigo de la app movil, el siguiente paso es sustituir sus datos fijos por llamadas `fetch()` a:

```text
https://damassev.busapp.mimoriregalos.es/api-demo/index.php?resource=assignments
https://damassev.busapp.mimoriregalos.es/api-demo/index.php?resource=communications
```

Para produccion real habria que cambiar esta API demo por usuarios reales, base de datos, HTTPS obligatorio, permisos por rol y claves fuera del codigo.
