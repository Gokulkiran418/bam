import React, { useMemo } from 'react';
import SoftBox from '@/components/SoftBox';
import SoftTypography from '@/components/SoftTypography';

interface DynamicFieldCellProps {
  value: any;
  dataType: string;
  onClick?: () => void;
}

export const DynamicFieldCell: React.FC<DynamicFieldCellProps> = ({ value, dataType, onClick }) => {
  const formattedValue = useMemo(() => {
    if (value === null || value === undefined || value === '') return '-';

    try {
      switch (dataType) {
        case 'date':
          const date = new Date(value);
          if (isNaN(date.getTime())) return '-';
          const day = String(date.getDate()).padStart(2, '0');
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const year = date.getFullYear();
          return `${day}/${month}/${year}`;

        case 'boolean':
          return value === true || value === 'true' ? 'Yes' : 'No';

        case 'number':
          const num = Number(value);
          if (isNaN(num)) return String(value);
          return num.toLocaleString();

        case 'select':
        case 'string':
        default:
          return String(value);
      }
    } catch (error) {
      console.error('Error formatting dynamic field value:', error);
      return String(value);
    }
  }, [value, dataType]);

  return (
    <SoftBox sx={{ cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
      <SoftTypography variant="body2">{formattedValue}</SoftTypography>
    </SoftBox>
  );
};
