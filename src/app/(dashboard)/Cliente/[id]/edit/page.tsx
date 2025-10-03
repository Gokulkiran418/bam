'use client';

import React, { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card } from '@mui/material';
import { ArrowBack as BackIcon } from '@mui/icons-material';
import SoftBox from '@/components/SoftBox';
import SoftButton from '@/components/SoftButton';
import SoftTypography from '@/components/SoftTypography';
import { ClientDialog } from '@/components/Client';
import { useClientStore } from '@/store/clientStore';

export default function EditClientPage() {
  const params = useParams();
  const router = useRouter();
  const clientId = params.id as string;

  const { selectedClient, fetchClientById } = useClientStore();

  useEffect(() => {
    if (clientId) {
      fetchClientById(clientId);
    }
  }, [clientId]);

  const handleClose = () => {
    router.push(`/Cliente/${clientId}`);
  };

  const handleSuccess = () => {
    router.push(`/Cliente/${clientId}`);
  };

  if (!selectedClient) {
    return (
      <SoftBox py={3}>
        <SoftTypography variant="h4">Loading client data...</SoftTypography>
      </SoftBox>
    );
  }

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
          Back
        </SoftButton>
        
        <SoftTypography variant="h3" fontWeight="medium">
          Edit Client: {selectedClient.fullName}
        </SoftTypography>
        <SoftTypography variant="body2" color="text" sx={{ mt: 1 }}>
          Update client information and custom fields
        </SoftTypography>
      </SoftBox>

      <Card>
        <SoftBox p={3}>
          <ClientDialog
            open={true}
            onClose={handleClose}
            client={selectedClient}
            mode="edit"
          />
        </SoftBox>
      </Card>
    </SoftBox>
  );
}
