import React from 'react';
import { Grid } from '@mui/material';
import SoftBox from '../SoftBox';
import SoftTypography from '../SoftTypography';

interface FieldGroupProps {
  title: string;
  children: React.ReactNode;
  subtitle?: string;
}

export const FieldGroup: React.FC<FieldGroupProps> = ({ title, subtitle, children }) => (
  <SoftBox mb={4}>
    <SoftBox mb={3}>
      <SoftTypography variant="h6" fontWeight="medium">
        {title}
      </SoftTypography>
      {subtitle && (
        <SoftTypography variant="caption" color="text">
          {subtitle}
        </SoftTypography>
      )}
    </SoftBox>
    <Grid container spacing={3}>
      {children}
    </Grid>
  </SoftBox>
);

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  fullWidth?: boolean;
  gridProps?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
  };
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  required,
  error,
  fullWidth = true,
  gridProps = { xs: 12, md: 6 },
  children,
}) => (
  <Grid item {...gridProps}>
    <SoftBox mb={2}>
      <SoftBox mb={1} display="flex" justifyContent="space-between">
        <SoftTypography
          component="label"
          variant="caption"
          fontWeight="bold"
          textTransform="capitalize"
        >
          {label} {required && <span style={{ color: '#fb8c00' }}>*</span>}
        </SoftTypography>
      </SoftBox>
      <SoftBox width={fullWidth ? '100%' : 'auto'}>
        {children}
      </SoftBox>
      {error && (
        <SoftTypography variant="caption" color="error" sx={{ mt: 0.5 }}>
          {error}
        </SoftTypography>
      )}
    </SoftBox>
  </Grid>
);
