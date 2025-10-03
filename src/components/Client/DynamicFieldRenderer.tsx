import React from 'react';
import { Switch, FormControlLabel } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { enGB } from 'date-fns/locale';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import SoftInput from '../SoftInput';
import SoftTypography from '../SoftTypography';
import SoftBox from '../SoftBox';
import Select from 'react-select';
import { ColumnMetadata, COLUMN_DATA_TYPES } from '../../service/columnService';

interface DynamicFieldRendererProps {
  column: ColumnMetadata;
  value: any;
  onChange: (value: any) => void;
  error?: string;
  disabled?: boolean;
  showLabel?: boolean;
}

export const DynamicFieldRenderer: React.FC<DynamicFieldRendererProps> = ({
  column,
  value,
  onChange,
  error,
  disabled = false,
  showLabel = true,
}) => {
  const renderField = () => {
    switch (column.dataType) {
      case COLUMN_DATA_TYPES.STRING:
        return (
          <SoftInput
            type="text"
            placeholder={column.displayName}
            value={value || ''}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
            error={!!error}
            disabled={disabled}
            required={column.isRequired}
            inputProps={{
              minLength: column.validationRules.minLength,
              maxLength: column.validationRules.maxLength,
              pattern: column.validationRules.pattern,
            }}
            data-field={column.columnName}
          />
        );

      case COLUMN_DATA_TYPES.NUMBER:
        return (
          <SoftInput
            type="number"
            placeholder={column.displayName}
            value={value || ''}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value) || null)}
            error={!!error}
            disabled={disabled}
            required={column.isRequired}
            inputProps={{
              min: column.validationRules.minValue,
              max: column.validationRules.maxValue,
              step: 'any',
            }}
            data-field={column.columnName}
          />
        );

      case COLUMN_DATA_TYPES.DATE:
        return (
          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
            <DatePicker
              value={value ? new Date(value) : null}
              onChange={(newValue) => onChange(newValue ? newValue.toISOString() : null)}
              disabled={disabled}
              slotProps={{
                textField: {
                  fullWidth: true,
                  error: !!error,
                  required: column.isRequired,
                  size: 'small',
                },
              }}
            />
          </LocalizationProvider>
        );

      case COLUMN_DATA_TYPES.BOOLEAN:
        return (
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(value)}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
              />
            }
            label=""
          />
        );

      case COLUMN_DATA_TYPES.SELECT:
        const options = (column.validationRules.selectOptions || []).map((opt) => ({ 
          value: String(opt), 
          label: String(opt) 
        }));
        

        
        return (
          <select
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            required={column.isRequired}
            data-field={column.columnName}
            style={{
              width: '100%',
              minHeight: '42px',
              padding: '8px 12px',
              borderRadius: '0.5rem',
              border: `1px solid ${error ? '#fd5c70' : '#d2d6da'}`,
              fontSize: '0.875rem',
              backgroundColor: disabled ? '#f5f5f5' : '#fff',
              color: disabled ? '#6c757d' : '#495057',
              outline: 'none',
              cursor: disabled ? 'not-allowed' : 'pointer'
            }}
          >
            <option value="" disabled={column.isRequired}>
              {`Select ${column.displayName.toLowerCase()}`}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case COLUMN_DATA_TYPES.PHONE:
        // Mapping from dial codes to ISO country codes for PhoneInput component
        const dialToCountryMap: Record<string, string> = { 
          "52": "MX", // Mexico
          "51": "PE", // Peru
          "1": "US",  // USA/Canada
        };
        
        return (
          <SoftBox
            sx={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #d2d6da',
              borderRadius: '0.5rem',
              px: 1,
              height: 42,
              backgroundColor: disabled ? '#f5f5f5' : 'transparent',
              opacity: disabled ? 0.6 : 1,
              '& .PhoneInput': { width: '100%', display: 'flex', alignItems: 'center' },
              '& .PhoneInputCountry': { mr: 1 },
              '& .PhoneInputInput': {
                border: 'none',
                outline: 'none',
                width: '100%',
                background: 'transparent',
                fontSize: '0.875rem',
                padding: '10px 8px',
                height: '100%',
              },
              '& .PhoneInputCountrySelect': { border: 'none', outline: 'none', background: 'transparent' },
              '& .PhoneInputCountryIcon': { border: 'none' },
              '& .PhoneInputCountrySelectArrow': { border: 'none' },
              ...(error && {
                borderColor: 'error.main',
                '&:focus-within': {
                  borderColor: 'error.main',
                },
              }),
            }}
          >
            <PhoneInput
              defaultCountry="US"
              value={value || ''}
              onChange={(newValue) => onChange(newValue || '')}
              disabled={disabled}
              international
              countryCallingCodeEditable
              limitMaxLength
              placeholder={`Enter ${column.displayName.toLowerCase()}`}
              countries={["MX", "PE", "US"]}
            />
          </SoftBox>
        );

      default:
        return (
          <SoftInput
            type="text"
            placeholder={column.displayName}
            value={value || ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
            error={!!error}
            disabled={disabled}
            required={column.isRequired}
          />
        );
      }
    };

  return (
    <SoftBox data-field={column.columnName}>
      {showLabel && (
        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
          <SoftTypography component="label" variant="caption" fontWeight="bold">
            {column.displayName}
            {column.isRequired && ' *'}
          </SoftTypography>
        </SoftBox>
      )}
      {renderField()}
      {error && (
        <SoftTypography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
          {error}
        </SoftTypography>
      )}
    </SoftBox>
  );
};
