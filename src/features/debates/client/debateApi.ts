import { apiClient } from "@/lib/axios";
import { toApiErrorMessage } from "@/lib/apiError";
import {
  debateSchema,
  debatesListSchema,
  deleteDebateResponseSchema,
  interventionsListSchema,
  speakerSourcesListSchema,
  toggleFavoriteResponseSchema,
} from "../schemas/DebateSchema";
import type {
  Debate,
  DebateIntervention,
  DeleteDebateResponse,
  SpeakerSourcesResponse,
} from "../types/Debate";

export async function listDebates(): Promise<Debate[]> {
  try {
    const response = await apiClient.get("/debates/list-debates");
    return debatesListSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to list debates"));
  }
}

export async function getDebateById(debateId: string): Promise<Debate> {
  try {
    const response = await apiClient.get(`/debates/${debateId}`);
    return debateSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to get debate"));
  }
}

export async function listDebateInterventions(
  debateId: string,
): Promise<DebateIntervention[]> {
  try {
    const response = await apiClient.get(`/debates/${debateId}/list-interventions`);
    return interventionsListSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to list interventions"));
  }
}

export async function deleteDebate(
  debateId: string,
): Promise<DeleteDebateResponse> {
  try {
    const response = await apiClient.delete(`/debates/delete-debate/${debateId}`);
    return deleteDebateResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to delete debate"));
  }
}

export async function regenerateDebate(
  debateId: string,
): Promise<DeleteDebateResponse> {
  try {
    const response = await apiClient.post(`/debates/regenerate-debate/${debateId}`);
    return deleteDebateResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to regenerate debate"));
  }
}

export async function toggleFavoriteDebate(
  debateId: string,
): Promise<Debate> {
  try {
    const response = await apiClient.post(`/debates/${debateId}/toggle-favorite`);
    return toggleFavoriteResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to toggle favorite"));
  }
}

export async function listFavoriteDebates(): Promise<Debate[]> {
  try {
    const response = await apiClient.get("/debates/favorites");
    return debatesListSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to list favorite debates"));
  }
}

export function getDebateStatusStreamUrl(debateId: string, accessToken: string): string {
  return `${import.meta.env.VITE_API_URL}/debates/${debateId}/status-stream?token=${encodeURIComponent(accessToken)}`;
}

export function getUserStreamUrl(accessToken: string): string {
  return `${import.meta.env.VITE_API_URL}/debates/user-stream?token=${encodeURIComponent(accessToken)}`;
}

export async function getSpeakerSources(
  debateId: string,
): Promise<SpeakerSourcesResponse[]> {
  try {
    const response = await apiClient.get(`/debates/${debateId}/speaker-sources`);
    return speakerSourcesListSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to get speaker sources"));
  }
}
