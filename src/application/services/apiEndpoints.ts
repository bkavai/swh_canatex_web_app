const BASE_URL = "https://l24cdo71y1.execute-api.us-east-1.amazonaws.com/Prod/canatexFileServer";

export const API_ENDPOINTS = {
  BASE_URL: BASE_URL,
  LIST_FILES: `${BASE_URL}/s3-files`,
  DOWNLOAD_FILE: `${BASE_URL}/download-file`,
  DELETE_FILE: `${BASE_URL}/delete-file`,
} as const;