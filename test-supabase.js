// Script de prueba para verificar la conexión con Supabase
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qcrbdcinopafemilqktc.supabase.co";
const supabaseAnonKey = "tu_anon_key_aqui"; // Reemplaza con tu anon key

console.log("🔧 Probando conexión con Supabase...");
console.log("URL:", supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  try {
    console.log("📡 Probando consulta de productos...");
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .limit(1);

    if (error) {
      console.error("❌ Error:", error);
    } else {
      console.log("✅ Conexión exitosa!");
      console.log("Datos:", data);
    }
  } catch (error) {
    console.error("❌ Error de conexión:", error);
  }
}

testConnection();

