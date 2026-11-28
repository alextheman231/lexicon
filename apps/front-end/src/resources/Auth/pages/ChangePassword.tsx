import { Page } from "@alextheman/components";
import { InternalLink } from "@alextheman/components/routing";
import { useSnackbarContext } from "@alextheman/components/snackbar";
import { az } from "@alextheman/utility";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import z from "zod";

import useAppForm from "src/hooks/useAppForm";
import useLocation from "src/hooks/useLocation";
import useChangePasswordMutation from "src/resources/Auth/queries/useChangePasswordMutation";
import formatError from "src/utility/errors/formatError";

const changePasswordFormSchema = z.object({
  currentPassword: az.field(z.string()),
  newPassword: az.field(
    z
      .string()
      .min(8, { error: "The password is too short. Please try a longer password." })
      .max(256, { error: "The password is too long. Please try a shorter password." }),
  ),
  newPasswordAgain: az.field(z.string()),
});

type ChangePasswordFormOutputType = z.output<typeof changePasswordFormSchema>;

function ChangePassword() {
  const { mutateAsync: putNewPassword } = useChangePasswordMutation();
  const { addSnackbar } = useSnackbarContext();
  const [_, setLocation] = useLocation();

  async function onSubmit(data: ChangePasswordFormOutputType) {
    try {
      await putNewPassword(data);
      addSnackbar("Password changed.", { severity: "success" });
      setLocation("/auth/sign-in");
    } catch (error) {
      addSnackbar(formatError(error), { severity: "error" });
    }
  }

  const form = useAppForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      newPasswordAgain: "",
    },
    onSubmit: async ({ value }) => {
      await onSubmit(az.with(changePasswordFormSchema).parse(value));
    },
    validators: {
      onSubmit: changePasswordFormSchema,
    },
  });

  return (
    <Page title="Change Password" disablePadding>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          await form.handleSubmit();
        }}
      >
        <CardContent>
          <form.AppField name="currentPassword">
            {(field) => {
              return <field.PasswordField label="Current Password" fullWidth required />;
            }}
          </form.AppField>
          <form.AppField name="newPassword">
            {(field) => {
              return <field.PasswordWithStrengthField label="New Password" fullWidth required />;
            }}
          </form.AppField>
          <form.AppField name="newPasswordAgain">
            {(field) => {
              return <field.PasswordField label="Confirm New Password" fullWidth required />;
            }}
          </form.AppField>
        </CardContent>
        <form.AppForm>
          <CardActions>
            <form.SubmitButton />
          </CardActions>
        </form.AppForm>
      </form>
      <Divider />
      <CardContent>
        Forgot your password?{" "}
        <InternalLink to="/auth/forgotten-password">Click here to reset</InternalLink>.
      </CardContent>
    </Page>
  );
}

export default ChangePassword;
