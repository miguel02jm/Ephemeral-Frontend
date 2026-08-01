import { z } from "zod";
import { apiClient } from "@/lib/axios";
import { toApiErrorMessage } from "@/lib/apiError";
import type {
  CreateSourceData,
  PresignedUrlResponseSource,
  RemoteSourceData,
  Source,
  SourceDeleteScope,
  UpdateSourceData,
} from "../types/Source";

const sourceSummarySchema = z.object({
  source_id: z.string(),
  name: z.string(),
  source_type: z.enum(["file", "remote"]),
  is_shared: z.boolean(),
  associated_speaker_id: z.string().nullable().optional(),
  processing_status: z.enum(["PENDING", "PROCESSING", "SUCCEEDED", "FAILED"]).optional(),
});

const sourceListSchema = z.array(sourceSummarySchema);

const sourceMutationResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  source_id: z.string(),
});

const presignedUploadUrlSchema: z.ZodType<PresignedUrlResponseSource> = z.object({
  presigned_url: z.string().url(),
  file_key: z.string(),
});

function mapSource(apiSource: z.infer<typeof sourceSummarySchema>): Source {
  return {
    source_id: apiSource.source_id,
    name: apiSource.name,
    source_type: apiSource.source_type,
    is_shared: apiSource.is_shared,
    associated_speaker_id: apiSource.associated_speaker_id ?? null,
    processing_status: apiSource.processing_status,
  };
}

export async function getSourceUploadUrl(contentType: string) {
  try {
    const response = await apiClient.post("/sources/files/upload-url", {
      content_type: contentType,
    });

    return presignedUploadUrlSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to get source upload URL"));
  }
}

export async function listSources(speakerId: string) {
  try {
    const response = await apiClient.get("/sources/list-sources", {
      params: {
        speaker_id: speakerId,
      },
    });

    const parsed = sourceListSchema.parse(response.data);
    return parsed.map(mapSource);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to fetch sources"));
  }
}

export async function createSource(data: CreateSourceData) {
  try {
    const response = await apiClient.post("/sources/create-source", data);
    return sourceMutationResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to create source"));
  }
}

export async function createRemoteSource(data: RemoteSourceData) {
  try {
    const response = await apiClient.post("/sources/create-remote-source", data);
    return sourceMutationResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to create remote source"));
  }
}

export async function updateSource(
  sourceId: string,
  speakerId: string,
  data: UpdateSourceData,
) {
  try {
    const payload = {
      ...(data.name !== undefined && { name: data.name }),
    };

    const response = await apiClient.patch(`/sources/update-source/${sourceId}`, payload, {
      params: {
        speaker_id: speakerId,
      },
    });

    return sourceMutationResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to update source"));
  }
}

export async function deleteSource(
  sourceId: string,
  speakerId: string,
  deleteScope: SourceDeleteScope = "global",
) {
  try {
    const response = await apiClient.delete(`/sources/delete-source/${sourceId}`, {
      params: {
        speaker_id: speakerId,
        delete_scope: deleteScope,
      },
    });

    return sourceMutationResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to delete source"));
  }
}
