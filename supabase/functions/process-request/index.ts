import { createClient } from "@supabase/supabase-js";
import fetch from "node-fetch"; // For making HTTP requests

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface RequestPayload {
  message: string;
  roomNumber: string;
}

async function handler(req: any) {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { message, roomNumber }: RequestPayload = await req.json(); // Use req.json() to get the body

    // Call Mistral API to process the request
    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
      },
      body: JSON.stringify({
        model: "mistral-medium",
        messages: [
          {
            role: "system",
            content: `You are a hotel service assistant. Extract service details from guest requests.
              Format response as JSON with:
              - serviceType (one of: Room Service, Housekeeping, Maintenance, Towels, Wake-up Call, Other)
              - description (detailed request description)
              - preferredTime (in HH:mm format if mentioned, or null)
              - specialNotes (additional instructions or null)`,
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const aiResponse = await response.json();
    let parsedRequest;
    try {
      parsedRequest = JSON.parse(aiResponse.choices[0].message.content);
    } catch (err) {
      return new Response(
        JSON.stringify({ error: "Failed to parse AI response" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Create service request in Supabase
    const supabase = createClient(
      process.env.SUPABASE_URL ?? "",
      process.env.SUPABASE_ANON_KEY ?? ""
    );

    const { data, error } = await supabase
      .from("service_requests")
      .insert({
        room_number: roomNumber,
        service_type: parsedRequest.serviceType,
        description: parsedRequest.description,
        preferred_time: parsedRequest.preferredTime || null,
        special_notes: parsedRequest.specialNotes || null,
        status: "Received",
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
}

export default handler; // Ensure this is exported for Supabase to call it
