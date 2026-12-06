"use server";

import { headers } from "next/headers";
import {
  executePublicAccountDeletion,
  verifySameOriginHeaders,
  type PublicDeletionActionState,
} from "@/lib/account-deletion";

export async function requestPublicAccountDeletionAction(
  _prevState: PublicDeletionActionState,
  formData: FormData
): Promise<PublicDeletionActionState> {
  const hdrs = await headers();
  if (
    !verifySameOriginHeaders(
      hdrs.get("origin"),
      hdrs.get("host"),
      hdrs.get("x-forwarded-host")
    )
  ) {
    return {
      status: "error",
      message: "Cross-origin or untrusted deletion requests are not permitted.",
    };
  }
  return executePublicAccountDeletion(formData);
}
