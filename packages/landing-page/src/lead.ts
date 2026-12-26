// Todos os formulários do site enviam para o mesmo endereço, que cria o lead no Kommo (código: TiagoCBurger/v4-2.0, integracoes/sleep-leads).
const LEAD_ENDPOINT = "https://sleep-leads.propdesk.workers.dev/lp";

// Tenta duas vezes e só termina sem erro quando o servidor confirma que guardou o lead.
export async function sendLead(body: URLSearchParams): Promise<void> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(LEAD_ENDPOINT, { method: "POST", body });
      if (!response.ok) throw new Error(`Envio recusado: ${response.status}`);
      return;
    } catch (error) {
      if (attempt === 2) throw error;
    }
  }
}
