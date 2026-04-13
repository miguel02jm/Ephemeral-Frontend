import { apiClient } from "@/lib/axios";
import { toApiErrorMessage } from "@/lib/apiError";
import {
  registerSiteRequestSchema,
  siteVerificationSchema,
  sitesListSchema,
  verifySiteRequestSchema,
  verifySiteResponseSchema,
  type RegisterSiteRequest,
  type SiteVerification,
  type VerifySiteRequest,
  type VerifySiteResponse,
} from "@/features/sites/schemas/siteSchema";

export async function listMySites(): Promise<SiteVerification[]> {
  try {
    const response = await apiClient.get("/sites/my-sites");
    return sitesListSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to fetch sites"));
  }
}

export async function registerSite(
  payload: RegisterSiteRequest,
): Promise<SiteVerification> {
  try {
    const requestBody = registerSiteRequestSchema.parse(payload);
    const response = await apiClient.post("/sites/register", requestBody);
    return siteVerificationSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to register site"));
  }
}

export async function verifySite(
  payload: VerifySiteRequest,
): Promise<VerifySiteResponse> {
  try {
    const requestBody = verifySiteRequestSchema.parse(payload);
    const response = await apiClient.post("/sites/verify", requestBody);
    return verifySiteResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to verify site"));
  }
}
