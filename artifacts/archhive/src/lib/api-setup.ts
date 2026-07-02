import { setAuthTokenGetter } from "@workspace/api-client-react";
import { getToken } from "./auth";

export function setupApiClient() {
  setAuthTokenGetter(async () => {
    return getToken();
  });
}
