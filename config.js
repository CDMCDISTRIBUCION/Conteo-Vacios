// Configuración de la app. Completar con los datos del proyecto de Supabase
// (Supabase > Project Settings > API). La "anon public key" es pública:
// la seguridad la dan las reglas de la base (RLS), no esta clave.
window.APP_CONFIG = {
  SUPABASE_URL: "https://cdyanmfqwzcssfjstxjm.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNkeWFubWZxd3pjc3NmanN0eGptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMDY0MTYsImV4cCI6MjExMjU4MjQxNn0.qc6AZaoalS2GGnCW0anyDOgH0kcpg_9qDqCBiSoVkGE",
  // Los usuarios que se escriben sin @ se completan con este dominio.
  // Ej.: el usuario "jperez" ingresa como jperez@conteo.local
  USER_DOMAIN: "conteo.local"
};
