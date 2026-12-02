// Solicitudes de prueba gratis que envían los restaurantes desde la landing.
import { supabase } from "@/lib/supabase";

export interface NuevaSolicitud {
  nombre: string;
  restaurante: string;
  telefono: string;
  ciudad: string;
  mesas: number | null;
  plan: "basico" | "pro";
  mensaje: string | null;
  acepta_datos: boolean;
}

// Sin .select(): el visitante no tiene permiso de leer la tabla, solo de insertar.
export async function enviarSolicitud(s: NuevaSolicitud): Promise<void> {
  const { error } = await supabase.from("solicitudes").insert(s);
  if (error) throw new Error(error.message);
}
