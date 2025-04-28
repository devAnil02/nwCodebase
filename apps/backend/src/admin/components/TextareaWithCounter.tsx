import React, { useMemo } from "react";

import {
  Box,
  Typography,
  TextareaProps,
  Textarea,
  Field,
} from "@strapi/design-system";
import { useIntl } from "react-intl";

interface TextareaWithCounterProps extends TextareaProps {
  attribute?: { type: string; [key: string]: any };
  contentTypeUID: string;
  placeholder?: string;
  intlLabel?: { id: string; defaultMessage: string };
  unique?: any;
  initialValue?: any;
  label?: string;
}

const TextareaWithCounter = ({
  contentTypeUID,
  attribute,
  name,
  onChange,
  value = "",
  required,
  disabled,
  placeholder,
  intlLabel,
  unique,
  initialValue,
  ...rest
}: TextareaWithCounterProps) => {
  const { formatMessage } = useIntl();

  const count = useMemo(() => (value ? value.length : 0), [value]);
  const countWords = useMemo(() => {
    if (!value) return 0;
    return value.trim() ? value.trim().split(/\s+/).length : 0;
  }, [value]);

  const fieldLabel = useMemo(
    () => (intlLabel ? formatMessage(intlLabel) : rest.label),
    [intlLabel, formatMessage, name],
  );

  return (
    <Field.Root name={name} required={required}>
      <Box>
        <Field.Label>{fieldLabel}</Field.Label>
        <Textarea
          name={name}
          onChange={onChange}
          value={value || ""}
          required={required} // Pass required here too
          disabled={disabled}
          placeholder={
            placeholder
              ? formatMessage({ id: placeholder, defaultMessage: placeholder })
              : undefined
          }
          {...rest}
        />
        <Box paddingTop={1} style={{ textAlign: "right" }}>
          <Typography variant="pi" textColor="neutral600">
            {count} characters, {countWords} words
          </Typography>
        </Box>
        <Field.Hint /> {/* Placeholder for hints if needed */}
        <Field.Error /> {/* Placeholder for errors */}
      </Box>
    </Field.Root>
  );
};

export default TextareaWithCounter;
