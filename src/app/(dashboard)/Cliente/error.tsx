'use client';

import React from 'react';
import { Card, Alert, Button, Box } from '@mui/material';
import { Refresh as RefreshIcon, ArrowBack as BackIcon } from '@mui/icons-material';
import SoftBox from '@/components/SoftBox';
import SoftButton from '@/components/SoftButton';
import SoftTypography from '@/components/SoftTypography';
import { useRouter } from 'next/navigation';

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ClienteErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  const router = useRouter();

  return (
    <SoftBox py={3}>
      <Card>
        <SoftBox p={4} textAlign="center">
          <SoftTypography variant="h3" color="error" fontWeight="bold" mb={2}>
            Something went wrong
          </SoftTypography>
          
          <SoftTypography variant="body1" color="text" mb={3}>
            {error.message || 'An unexpected error occurred while loading clients.'}
          </SoftTypography>

          <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
            <SoftButton
              variant="contained"
              color="primary"
              onClick={reset}
              startIcon={<RefreshIcon />}
            >
              Try Again
            </SoftButton>
            
            <SoftButton
              variant="outlined"
              color="secondary"
              onClick={() => router.push('/dashboard')}
              startIcon={<BackIcon />}
            >
              Back to Dashboard
            </SoftButton>
          </Box>
        </SoftBox>
      </Card>
    </SoftBox>
  );
}
