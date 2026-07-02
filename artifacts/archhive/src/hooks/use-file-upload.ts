import { useRequestUploadUrl } from "@workspace/api-client-react";

export function useFileUpload() {
  const requestUpload = useRequestUploadUrl();

  const uploadFile = async (file: File) => {
    // 1. Request presigned URL
    const res = await requestUpload.mutateAsync({
      data: {
        name: file.name,
        size: file.size,
        contentType: file.type,
      },
    });

    const { uploadURL, objectPath } = res;

    // 2. PUT file directly to GCS
    const uploadRes = await fetch(uploadURL, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type,
      },
    });

    if (!uploadRes.ok) {
      throw new Error("Failed to upload file to storage");
    }

    return objectPath;
  };

  return { uploadFile, isPending: requestUpload.isPending };
}
