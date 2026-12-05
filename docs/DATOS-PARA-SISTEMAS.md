# Datos para el equipo de sistemas: apuntar `quiniela.ligakiniela.com` a la web nueva

Fecha: 29-oct-2026. Web alojada en Vercel (proyecto `liga-kiniela-landing`). El dominio ya está agregado en Vercel; falta el registro DNS.

## 1. Registro DNS a crear (Cloudflare, zona `ligakiniela.com`)

| Campo | Valor |
|---|---|
| Tipo | **CNAME** |
| Nombre | **quiniela** |
| Destino (Target) | **`8ddd360a118762aa.vercel-dns-017.com`** |
| Proxy | **DNS only** (nube gris, desactivado) |
| TTL | Auto |

- El destino es el valor que Vercel mostró para este proyecto el 29-oct-2026. Si Vercel lo cambia, el panel manda: Vercel → proyecto → Settings → Domains → `quiniela.ligakiniela.com` → "View DNS configuration".
- Valor alternativo antiguo, que Vercel indica que sigue funcionando: `cname.vercel-dns.com`.
- **Proxy desactivado:** Vercel no recomienda pasar por el proxy naranja de Cloudflare (puede romper la emisión del certificado HTTPS).
- **Solo este registro.** No se modifica la raíz `ligakiniela.com`, ni otros registros, ni SSL/TLS, ni reglas ni redirecciones. El subdominio `quiniela` hoy no existe (se verificó el 29-oct-2026), así que no se pisa nada.

## 2. Qué pasa después

1. Vercel detecta el registro (minutos, a veces unas horas) y el dominio pasa de "Invalid Configuration" a "Valid Configuration".
2. Vercel emite el certificado y la web queda en **https://quiniela.ligakiniela.com** (el `http://` redirige a `https`).
3. Se cambia la variable `NEXT_PUBLIC_SITE_URL` a `https://quiniela.ligakiniela.com` y se redespliega.

## 3. Permiso del servidor de `ligakiniela.com` (origen de los datos)

La web nueva consulta `https://ligakiniela.com/get-active-kinielas` **desde los servidores de Vercel** (no desde el navegador del usuario), una vez por minuto como máximo por instancia, con una petición GET normal.

- **Hoy funciona sin cambios:** se comprobó el 29-oct-2026 que esa consulta desde Vercel responde bien y la web muestra los datos reales. No hay que abrir nada.
- **Solo si en el futuro se endurece Cloudflare** (WAF, "Bot Fight Mode", reglas de país o de tasa), debe permitirse la ruta `GET /get-active-kinielas` para las peticiones de Vercel. Si dejara de responder, la web sigue mostrando el último dato bueno (hasta que vuelva el origen) y después un aviso claro.
- **No hace falta CORS:** la consulta es de servidor a servidor.
- **No se debe quitar ni mover** la ruta `/get-active-kinielas` de `ligakiniela.com`: es la única fuente de datos de la web.
