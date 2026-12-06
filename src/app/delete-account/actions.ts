"use server";

import {
  executePublicAccountDeletion,
  type PublicDeletionActionState,
} from "@/lib/account-deletion";

export async function requestPublicAccountDeletionAction(
  _prevState: PublicDeletionActionState,
  formData: FormData
): Promise<PublicDeletionActionState> {
  return executePublicAccountDeletion(formData);
}
