'use client';

import React from 'react';
import { Card, Box } from '@mui/material';
import { ArrowBack as BackIcon } from '@mui/icons-material';
import SoftBox from '@/components/SoftBox';
import SoftButton from '@/components/SoftButton';
import SoftTypography from '@/components/SoftTypography';
import { ClientDialog } from '@/components/Client';
import { useRouter } from 'next/navigation';

export default function CreateClientPage() {
  const router = useRouter();

  const handleClose = () => {
    router.push('/Cliente');
  };

  const handleSuccess = () => {
    router.push('/Cliente');
  };

  return (
    <SoftBox py={3}>
      <SoftBox mb={3}>
        <SoftButton
          variant="outlined"
          color="secondary"
          onClick={() => router.back()}
          startIcon={<BackIcon />}
          sx={{ mb: 2 }}
        >
          Back to Clients
        </SoftButton>
        
        <SoftTypography variant="h3" fontWeight="medium">
          Add New Client
        </SoftTypography>
        <SoftTypography variant="body2" color="text" sx={{ mt: 1 }}>
          Create a new client profile with all necessary information
        </SoftTypography>
      </SoftBox>

      <Card>
        <SoftBox p={3}>
          {/* We'll render the dialog content directly here for a full page experience */}
          <ClientDialog
            open={true}
            onClose={handleClose}
            mode="create"
          />
        </SoftBox>
      </Card>
    </SoftBox>
  );
}
