# Publicar Liga Kiniela en Vercel

Estado hoy (28-oct-2026): el código está listo y commiteado en `main` (6 commits por delante de GitHub: **aún no se ha subido**). Repositorio: `github.com/moisesmolinapcv-debug/LIGA-KINIELA-LANDING`.

## Antes de empezar: 3 riesgos que conviene conocer

1. **Cloudflare puede bloquear a Vercel.** La web pide los datos a `ligakiniela.com/get-active-kinielas`, y ese sitio está detrás de Cloudflare. Desde la computadora de desarrollo responde bien, pero desde los servidores de Vercel Cloudflare podría pedir una verificación y responder 403. Se comprueba en el paso 6. Si falla, quien administra `ligakiniela.com` debe permitir ese endpoint (regla de Cloudflare para esa ruta).
2. **No apuntes el dominio `ligakiniela.com` a esta web sin confirmar antes.** Esa dirección es hoy la fuente de los datos. Si la raíz del dominio pasa a Vercel, la ruta `/get-active-kinielas` deja de existir y la web se queda sin datos. Usa otro dominio, o un subdominio (por ejemplo `www`, `info`, `kiniela`), o confirma primero que el servidor actual seguirá respondiendo esa ruta.
3. **El admin (`/admin`) quedará visible en internet.** Hoy el PIN se valida en el navegador, aparece en pantalla en el mensaje de error, y las tablas de Supabase aceptan cambios de cualquiera con la clave pública. Lo dejamos así por decisión tuya (D7), pero publicado deja de ser un riesgo teórico: cualquier persona que encuentre `/admin` podría cambiar banners y campeones. **Recomiendo cerrarlo antes de publicar** (ver "Antes del lanzamiento" al final).

## Paso 1. Subir el código a GitHub

Lo hago yo cuando me lo pidas, o lo haces tú:

```bash
git push origin main
```

(No incluye `downloaded_logos/` ni `POOL DE LOGOS ALIADOS.md`: no están commiteados.)

## Paso 2. Crear el proyecto en Vercel

1. Entra a vercel.com e inicia sesión con tu cuenta de GitHub.
2. **Add New → Project** y elige el repositorio `LIGA-KINIELA-LANDING`.
3. Vercel detecta **Next.js** solo. No cambies el comando de build ni la carpeta de salida.
4. En **Settings → General → Node.js Version** elige **20.x** o **22.x**.
5. Región de las funciones: la predeterminada (Washington D.C., `iad1`) es la más cercana a Venezuela entre las comunes. No cambies nada.

## Paso 3. Variables de entorno

En **Settings → Environment Variables**, agrégalas para **Production** y **Preview**. Los valores están en tu archivo `.env.local` (no los copies a ningún chat ni a GitHub).

| Variable | Valor | Para qué |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | la URL de tu proyecto Supabase | banners, campeones y capa manual |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | la clave pública (anon) de Supabase | lo mismo |
| `NEXT_PUBLIC_SITE_URL` | `https://` + la dirección de la web (ver abajo) | dirección canónica, sitemap e imagen para redes |

Sobre `NEXT_PUBLIC_SITE_URL`:
- **Mientras pruebas:** pon la dirección que te dé Vercel (algo como `https://liga-kiniela-landing.vercel.app`, sin barra al final). Si la dejas vacía, la web se declara a sí misma como `https://ligakiniela.com`, y los buscadores la tomarían por copia de ese sitio.
- **Cuando tengas dominio:** cámbiala por el dominio definitivo y **vuelve a desplegar** (las variables `NEXT_PUBLIC_` se fijan al construir, así que el cambio no se aplica hasta un nuevo despliegue). Te lo recordaré cuando lo menciones.

Nota: el código tiene un valor de respaldo de Supabase, así que la web funcionaría aunque olvides las dos primeras. Aun así, defínelas: es lo correcto y facilita cambiar de base de datos.

## Paso 4. Desplegar

Pulsa **Deploy**. La primera construcción tarda 1 a 2 minutos. Vercel te da una dirección `.vercel.app`.

## Paso 5. Revisar Supabase (una vez)

- Las tablas `match_meta` y `pool_overrides` ya existen (ejecutaste el SQL).
- El almacén de imágenes `banners` ya existe (el banner actual está guardado ahí).
- No necesitas configurar CORS para esta web.

## Paso 6. Comprobar que todo funciona (en la dirección .vercel.app)

| Abre | Debe pasar |
|---|---|
| `/api/kinielas` | Muestra datos en JSON con `"source":"live"`. Si responde un error 502 o `upstream_unavailable`, es el riesgo 1 (Cloudflare): avísame |
| `/` | Premio, reloj, boleto con los 10 partidos y escudos, aliados con logos |
| `/terminos` | Reglamento y términos completos |
| `/robots.txt` y `/sitemap.xml` | Existen y mencionan tu dirección, no `ligakiniela.com` |
| `/admin` | Pide PIN y carga |
| Pega el enlace en WhatsApp | Aparece la imagen azul con Kini y el eslogan (WhatsApp guarda la vista previa en caché) |

Después haz las **12 pruebas del teléfono** de `docs/M6-informe.md` y vuelve a medir el LCP con Lighthouse sobre la dirección real.

## Paso 7. Dominio (cuando lo tengas)

1. **Settings → Domains → Add** y sigue las instrucciones de DNS que muestra Vercel.
2. Cambia `NEXT_PUBLIC_SITE_URL` por el dominio definitivo y redespliega.
3. Lee otra vez el riesgo 2 antes de elegir el dominio.

## Plan de Vercel

El plan gratuito (Hobby) de Vercel es para proyectos personales y sin fines comerciales, según sus términos. Una web de una marca de pronósticos es comercial, así que lo previsto es el plan **Pro**. Confírmalo en vercel.com/pricing y revisa su política de uso aceptable respecto a contenido de apuestas antes de contratar.

## Si algo sale mal

En **Deployments** puedes volver a cualquier despliegue anterior con un clic (**Promote to Production** o **Instant Rollback**), sin tocar el código.

## Antes del lanzamiento (recomendado)

- **Cerrar el admin (M7, aproximadamente un módulo):** validar el PIN en el servidor, no mostrarlo en pantalla, y restringir en Supabase quién puede escribir. Es lo más importante pendiente.
- Volver a medir el LCP en Vercel (meta: menos de 2,5 s).
- Corregir en la guía v2.1: `READHAIRBET.COM` por `REDHAIRBET.COM` y añadir las preguntas de edad y juego responsable.
