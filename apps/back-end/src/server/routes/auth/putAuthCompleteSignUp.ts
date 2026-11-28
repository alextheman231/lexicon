import type { Router } from "express";

import { minutesToMs } from "@alextheman/utility";
import { completeSignUpDataSchema, parseCompleteSignUpData, UserState } from "@lexicon/models";

import { getConnection } from "src/database/connection";
import { TokenPurpose } from "src/models/auth/TokenPurpose";
import resetPassword from "src/services/auth/resetPassword";
import verifyToken from "src/services/auth/verifyToken";
import changeUserState from "src/services/users/changeUserState";
import APIError from "src/utility/errors/APIError";
import handleEndpointMiddleware from "src/utility/handlers/handleEndpointMiddleware";
import handleRateLimit from "src/utility/handlers/handleRateLimit";
import handleRequestBodyValidation from "src/utility/handlers/handleRequestBodyValidation";

function putAuthCompleteSignUp(auth: Router) {
  auth.put(
    "/complete-sign-up",
    handleRateLimit({
      limit: 10,
      windowMs: minutesToMs(15),
    }),
    handleRequestBodyValidation(completeSignUpDataSchema),
    handleEndpointMiddleware(async (request, response) => {
      const connection = getConnection();

      const data = parseCompleteSignUpData(request.body);
      const userId = await verifyToken(data.token, TokenPurpose.COMPLETE_SIGN_UP);

      if (data.password !== data.passwordAgain) {
        throw new APIError(
          400,
          "PASSWORDS_DO_NOT_MATCH",
          "The passwords do not match. Please try again.",
        );
      }

      await connection.transaction(async (transaction) => {
        await resetPassword(transaction, userId, data.password);
        await changeUserState(transaction, userId, {
          newState: UserState.VERIFIED,
          updatedById: null,
        });
      });

      response.status(200).send({});
    }),
  );
}

export default putAuthCompleteSignUp;
