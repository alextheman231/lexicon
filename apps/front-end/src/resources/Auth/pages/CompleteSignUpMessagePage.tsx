import type { UserInfo } from "@lexicon/models";

import { Page } from "@alextheman/components";
import { createItemQueryBoundary } from "@alextheman/components/QueryBoundary";

import useUserInfoQuery from "src/resources/Users/queries/useUserInfoQuery";

interface SignUpConfirmationProps {
  userId: string;
}

const QueryBoundary = createItemQueryBoundary<UserInfo>();

function CompleteSignUpMessagePage({ userId }: SignUpConfirmationProps) {
  const { data, isPending, error } = useUserInfoQuery(userId);

  return (
    <Page title="Complete Sign-up">
      <QueryBoundary.Context data={data} isLoading={isPending} error={error}>
        <QueryBoundary.Data>
          {(user) => {
            return `We have sent an email to ${user.email}. Please follow the instructions in the email to complete sign-up.`;
          }}
        </QueryBoundary.Data>
      </QueryBoundary.Context>
    </Page>
  );
}

export default CompleteSignUpMessagePage;
