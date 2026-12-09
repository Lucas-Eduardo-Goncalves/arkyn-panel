import type { HttpTrafficLoader } from "~/client/types/httpTrafficLoader";

type HttpTrafficRecord = NonNullable<HttpTrafficLoader["httpTrafficRecord"]>;

function formatPayload(data: string | null | undefined): string | null {
  if (data === null || data === undefined) return null;

  const trimmed = data.trim();
  if (!trimmed || trimmed === "null") return null;

  try {
    const parsed = JSON.parse(trimmed);
    if (parsed === null) return null;
    if (typeof parsed === "object" && Object.keys(parsed).length === 0) {
      return null;
    }
    if (typeof parsed === "string") return parsed.trim() || null;
    return JSON.stringify(parsed, null, 2);
  } catch {
    return trimmed;
  }
}

function statusEmoji(status: number) {
  if (status >= 500) return "🔴";
  if (status >= 400) return "🟠";
  if (status >= 300) return "🔵";
  return "🟢";
}

function codeSection(title: string, content: string) {
  return [`*${title}*`, "```", content, "```"].join("\n");
}

function formatWhatsappMessage(record: HttpTrafficRecord) {
  const { domain, pathname, method, status, request, response } = record;

  const header = [
    `*Method:* ${method.toUpperCase()}`,
    `*Domain:* ${domain}`,
    `*Pathname:* ${pathname}`,
    `*Status:* ${statusEmoji(status)} ${status}`,
  ].join("\n");

  const sections = [header];

  const queryParams = formatPayload(request?.queryParams);
  if (queryParams) sections.push(codeSection("Request params:", queryParams));

  const requestBody = formatPayload(request?.bodyPreview);
  if (requestBody) sections.push(codeSection("Request body:", requestBody));

  const responseBody = formatPayload(response?.bodyPreview);
  if (responseBody) sections.push(codeSection("Response body:", responseBody));

  return sections.join("\n\n");
}

export { formatWhatsappMessage };
