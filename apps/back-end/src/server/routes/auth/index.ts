import type { Router } from "express";

import getAuthGoogle from "src/server/routes/auth/getAuthGoogle";
import getAuthGoogleCallback from "src/server/routes/auth/getAuthGoogleCallback";
import postAuthEndToEnd from "src/server/routes/auth/postAuthEndToEnd";
import postAuthLogin from "src/server/routes/auth/postAuthLogin";
import postAuthLogout from "src/server/routes/auth/postAuthLogout";
import putAuthChangePassword from "src/server/routes/auth/putAuthChangePassword";
import putAuthCompleteSignUp from "src/server/routes/auth/putAuthCompleteSignUp";
import putAuthForgottenPassword from "src/server/routes/auth/putAuthForgottenPassword";
import putAuthResetPassword from "src/server/routes/auth/putAuthResetPassword";
import registerEndpoints from "src/utility/initialisers/registerEndpoints";

function initialiseAuthRouter(router: Router) {
  registerEndpoints(router, {
    getAuthGoogle,
    getAuthGoogleCallback,
    postAuthEndToEnd,
    postAuthLogin,
    postAuthLogout,
    putAuthChangePassword,
    putAuthCompleteSignUp,
    putAuthForgottenPassword,
    putAuthResetPassword,
  });
}

export default initialiseAuthRouter;
