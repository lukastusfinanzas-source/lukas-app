/* ===================================================================
   Conexión de Lukas con tu proyecto de Supabase.

   Las dos líneas de abajo son públicas a propósito: van dentro de la
   página y cualquiera que la visite las puede ver. Por sí solas no
   abren nada, porque la base de datos solo entrega las filas de quien
   tiene la sesión abierta.

   La clave que dice "secret" NUNCA va aquí ni en ningún archivo del
   sitio: ésa sí da acceso total y se queda solo contigo.
   =================================================================== */
window.LUKAS_SUPABASE = {
  url:  "https://jwupxevarpzwdxiizlma.supabase.co",
  anon: "sb_publishable_q3u03Oyqsx88FalBAryacg_sVeV5Ava",

  /* Dirección de la función que lee el correo, ya desplegada en Supabase.
     Si algún día cambias de proyecto, aquí va la nueva. Dejarla vacía
     apaga la función del correo sin romper nada más. */
  funcionCorreo: "https://jwupxevarpzwdxiizlma.supabase.co/functions/v1/correo"
};

/* Dónde se descargan las apps nativas de Android y iPhone, que arma GitHub.
   Cambia TU-USUARIO por tu nombre de usuario de GitHub (solo una vez; la
   guía te dice cuándo). Mientras diga TU-USUARIO, la página de descarga
   ofrece la instalación desde el navegador, como siempre. */
window.LUKAS_APPS = {
  android: "https://github.com/TU-USUARIO/lukas-app/releases/latest/download/lukas.apk",
  iphone:  "https://github.com/TU-USUARIO/lukas-app/releases/latest/download/lukas-iphone.ipa"
};
