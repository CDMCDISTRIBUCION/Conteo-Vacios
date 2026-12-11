// Configuración de la app. Completar con los datos del proyecto de Supabase
// (Supabase > Project Settings > API). La "anon public key" es pública:
// la seguridad la dan las reglas de la base (RLS), no esta clave.
window.APP_CONFIG = {
  SUPABASE_URL: "https://TU-PROYECTO.supabase.co",
  SUPABASE_ANON_KEY: "TU-ANON-PUBLIC-KEY",
  // Los usuarios que se escriben sin @ se completan con este dominio.
  // Ej.: el usuario "jperez" ingresa como jperez@conteo.local
  USER_DOMAIN: "conteo.local"
};
