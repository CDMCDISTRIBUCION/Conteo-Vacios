// Configuración de la app. Completar con los datos del proyecto de Supabase
// (Supabase > Project Settings > API). La "anon public key" es pública:
// la seguridad la dan las reglas de la base (RLS), no esta clave.
window.APP_CONFIG = {
  SUPABASE_URL: "https://cdyanmfqwzcssfjstxjm.supabase.co/rest/v1/",
  SUPABASE_ANON_KEY: "sb_publishable_Qa0S6Jr377Ea9EBmqQrkmQ_rN0bw3Mg",
  // Los usuarios que se escriben sin @ se completan con este dominio.
  // Ej.: el usuario "jperez" ingresa como jperez@conteo.local
  USER_DOMAIN: "conteo.local"
};
