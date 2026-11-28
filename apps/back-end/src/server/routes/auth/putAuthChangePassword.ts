import type { Router } from "express";

import { changePasswordDataSchema, parseChangePasswordData } from "@lexicon/models";

import { getConnection } from "src/database/connection";
import InvalidCredentialsError from "src/services/auth/errors/InvalidCredentialsError";
import resetPassword from "src/services/auth/resetPassword";
import verifyPassword from "src/services/auth/verifyPassword";
import APIError from "src/utility/errors/APIError";
import handleAuthenticatedEndpointMiddleware from "src/utility/handlers/handleAuthenticatedEndpointMiddleware";
import handleRequestBodyValidation from "src/utility/handlers/handleRequestBodyValidation";

function putAuthChangePassword(auth: Router) {
  auth.put(
    "/change-password",
    handleRequestBodyValidation(changePasswordDataSchema),
    handleAuthenticatedEndpointMiddleware(async (request, response) => {
      const connection = getConnection();
      const data = parseChangePasswordData(request.body);

      if (!(await verifyPassword(connection, request.user.id, data.currentPassword))) {
        throw new InvalidCredentialsError();
      }

      if (data.newPassword !== data.newPasswordAgain) {
        throw new APIError(
          400,
          "PASSWORDS_DO_NOT_MATCH",
          "The new passwords do not match. Please try again.",
        );
      }

      await connection.transaction(async (transaction) => {
        await resetPassword(transaction, request.user.id, data.newPassword);
      });

      response.status(200).send({});
    }),
  );
}

export default putAuthChangePassword;
