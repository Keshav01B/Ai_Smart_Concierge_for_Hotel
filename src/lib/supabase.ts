import { createClient } from "@supabase/supabase-js";
import { Database } from "./database.types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export const subscribeToServiceRequests = (
  callback: (payload: any) => void,
  roomNumber?: string
) => {
  const query = supabase
    .channel("service_requests_channel")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "service_requests",
        filter: roomNumber ? `room_number=eq.${roomNumber}` : undefined,
      },
      callback
    )
    .subscribe();

  return () => {
    supabase.removeChannel(query);
  };
};
