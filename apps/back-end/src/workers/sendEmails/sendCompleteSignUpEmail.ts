import type { Email } from "@lexicon/models";

import type { Transaction } from "src/database/connection";

import { TokenPurpose } from "src/models/auth/TokenPurpose";
import generateToken from "src/services/auth/generateToken";
import getSignUpLink from "src/services/auth/getSignUpLink";
import changeEmailSent from "src/services/emails/changeEmailSent";
import sendEmail from "src/services/emails/sendEmail";
import logIfNotTest from "src/utility/miscellaneous/logIfNotTest";
import renderHtmlTemplate from "src/utility/template/renderHtmlTemplate";

async function sendCompleteSignUpEmail(connection: Transaction, email: Email) {
  logIfNotTest(`Sending ${email.ident} email ${email.id}`);
  const token = await generateToken(email.recipientId, TokenPurpose.COMPLETE_SIGN_UP);
  await changeEmailSent(connection, email.id);

  const template = await renderHtmlTemplate("completeSignUp.html", {
    ...email.context,
    signUpLink: getSignUpLink({ token }),
  });
  await sendEmail(email.recipientEmail, {
    subject: "Complete your sign-up to Lexicon",
    html: template,
  });

  logIfNotTest(`${email.ident} email ${email.id} sent`);
}

export default sendCompleteSignUpEmail;
