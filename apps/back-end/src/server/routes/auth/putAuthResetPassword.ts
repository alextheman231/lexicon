import type { Router } from "express";

import { minutesToMs } from "@alextheman/utility";
import { parseResetPasswordData, resetPasswordDataSchema } from "@lexicon/models";

import { getConnection } from "src/database/connection";
import { TokenPurpose } from "src/models/auth/TokenPurpose";
import resetPassword from "src/services/auth/resetPassword";
import verifyToken from "src/services/auth/verifyToken";
import APIError from "src/utility/errors/APIError";
import handleEndpointMiddleware from "src/utility/handlers/handleEndpointMiddleware";
import handleRateLimit from "src/utility/handlers/handleRateLimit";
import handleRequestBodyValidation from "src/utility/handlers/handleRequestBodyValidation";

function putAuthResetPassword(auth: Router) {
  auth.put(
    "/reset-password",
    handleRateLimit({
      limit: 10,
      windowMs: minutesToMs(15),
    }),
    handleRequestBodyValidation(resetPasswordDataSchema),
    handleEndpointMiddleware(async (request, response) => {
      const connection = getConnection();

      const data = parseResetPasswordData(request.body);
      const userId = await verifyToken(data.token, TokenPurpose.FORGOTTEN_PASSWORD);

      if (data.password !== data.passwordAgain) {
        throw new APIError(
          400,
          "PASSWORDS_DO_NOT_MATCH",
          "The passwords do not match. Please try again.",
        );
      }

      await connection.transaction(async (transaction) => {
        await resetPassword(transaction, userId, data.password);
      });

      response.status(200).send({});
    }),
  );
}

export default putAuthResetPassword;
