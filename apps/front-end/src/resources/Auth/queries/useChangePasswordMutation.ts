import type { ChangePasswordData } from "@lexicon/models";

import useMutation from "src/hooks/query/useMutation";
import useQueryInvalidation from "src/hooks/query/useQueryInvalidation";
import lexiconAuthenticatedClient from "src/utility/lexiconAuthenticatedClient";

function useChangePasswordMutation() {
  const invalidate = useQueryInvalidation("auth");

  return useMutation({
    mutationFn: async (data: ChangePasswordData) => {
      await lexiconAuthenticatedClient.put("/api/v1/auth/change-password", data);
    },
    onSuccess: invalidate,
  });
}

export default useChangePasswordMutation;
