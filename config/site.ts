import { env } from "@/lib/env";
import { messages } from "@/lib/messages";

function siteUrl(): URL | undefined {
  if (!env.SITE_URL) {
    return undefined;
  }

  return new URL(env.SITE_URL);
}

export const site = {
  name: messages.common.productName,
  description: messages.seo.homeDescription,
  url: siteUrl(),
} as const;
