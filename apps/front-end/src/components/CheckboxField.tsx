import type { CheckboxProps } from "@mui/material/Checkbox";
import type { TypographyProps } from "@mui/material/Typography";

import { useFieldContext } from "@alextheman/components/form";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";

import combineHelperText from "src/components/helpers/combineHelperText";

interface CheckboxFieldProps extends CheckboxProps {
  fullWidth?: boolean;
  helperText?: string;
  label: string;
  required?: boolean;
  labelProps?: TypographyProps;
  disabled?: boolean;
}

function CheckboxField({
  fullWidth,
  helperText,
  label,
  required,
  labelProps,
  disabled,
  ...checkboxProps
}: CheckboxFieldProps) {
  const field = useFieldContext();

  return (
    <FormControl
      component="fieldset"
      error={field.state.meta.errors.length > 0}
      fullWidth={fullWidth}
      required={required}
      disabled={disabled}
    >
      <FormControlLabel
        label={label}
        control={
          <Checkbox
            checked={field.state.value === true}
            onChange={(_, checked) => {
              field.handleChange(checked);
            }}
            {...checkboxProps}
          />
        }
        slotProps={{ typography: labelProps }}
      />
      <FormHelperText>{combineHelperText(helperText, field.state.meta.errors)}</FormHelperText>
    </FormControl>
  );
}

export default CheckboxField;
