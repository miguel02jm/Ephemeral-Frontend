import { z } from "zod";

export const siteVerificationSchema = z.object({
  site_id: z.string().uuid(),
  user_id: z.string().uuid(),
  domain: z.string(),
  verification_token: z.string(),
  speaker_id: z.string().uuid(),
  speaker_name: z.string(),
  speaker_avatar_download_url: z.string().url().nullable(),
  is_verified: z.boolean(),
  meta_tag: z.string(),
});

export const sitesListSchema = z.array(siteVerificationSchema);

export const registerSiteRequestSchema = z.object({
  domain: z.string().min(1).max(255),
  speaker_id: z.string().uuid(),
});

export const verifySiteRequestSchema = z.object({
  domain: z.string().min(1).max(255),
});

export const verifySiteResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  domain: z.string(),
  is_verified: z.boolean(),
});

export type SiteVerification = z.infer<typeof siteVerificationSchema>;
export type RegisterSiteRequest = z.infer<typeof registerSiteRequestSchema>;
export type VerifySiteRequest = z.infer<typeof verifySiteRequestSchema>;
export type VerifySiteResponse = z.infer<typeof verifySiteResponseSchema>;
