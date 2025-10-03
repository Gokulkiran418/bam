import React, { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Box,
  Typography,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  PersonOff as DeactivateIcon,
  Person as ActivateIcon,
} from '@mui/icons-material';
import SoftBox from '../SoftBox';
import SoftButton from '../SoftButton';
import SoftTypography from '../SoftTypography';
import SoftBadge from '../SoftBadge';
import { useClientStore } from '../../store/clientStore';
import { useColumnStore } from '../../store/columnStore';
import { Client } from '../../service/clientService';
import { ColumnMetadata } from '../../service/columnService';

interface ClientTableProps {
  onEditClient: (client: Client) => void;
  onViewClient: (client: Client) => void;
  onDeleteClient: (client: Client) => void;
}

export const ClientTable: React.FC<ClientTableProps> = ({
  onEditClient,
  onViewClient,
  onDeleteClient,
}) => {
  const {
    clients,
    isLoading,
    pagination,
    setPage,
    setActiveStatus,
    fetchClients,
  } = useClientStore();

  const { columns, fetchColumns, getCustomFieldsForClient } = useColumnStore();

  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // Fetch dynamic columns for Client entity
  useEffect(() => {
    fetchColumns('Client');
  }, [fetchColumns]);

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelectedClients(clients.map(client => client.id!));
    } else {
      setSelectedClients([]);
    }
  };

  const handleSelectClient = (clientId: string) => {
    setSelectedClients(prev => 
      prev.includes(clientId)
        ? prev.filter(id => id !== clientId)
        : [...prev, clientId]
    );
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, client: Client) => {
    setAnchorEl(event.currentTarget);
    setSelectedClient(client);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedClient(null);
  };

  const handleStatusToggle = async (client: Client) => {
    await setActiveStatus(client.id!, !client.isActive);
    handleMenuClose();
  };

  const getStatusBadge = (client: Client) => {
    if (!client.isActive) {
      return <SoftBadge variant="contained" color="secondary" size="xs" badgeContent="Inactive" />;
    }
    
    const statusColors: Record<string, any> = {
      'Lead': 'info',
      'Prospect': 'warning', 
      'Active': 'success',
      'Inactive': 'error',
    };

    return (
      <SoftBadge 
        variant="contained" 
        color={statusColors[client.clientStatus] || 'primary'} 
        size="xs" 
        badgeContent={client.clientStatus} 
      />
    );
  };

  const renderDynamicFieldValue = (value: any, column: ColumnMetadata) => {
    if (value === null || value === undefined || value === '') {
      return <Typography variant="body2" color="textSecondary">-</Typography>;
    }

    switch (column.dataType) {
      case 'date':
        return new Date(value).toLocaleDateString('en-GB');
      case 'boolean':
        return value ? 'Yes' : 'No';
      case 'number':
        return typeof value === 'number' ? value.toLocaleString() : value;
      default:
        return String(value);
    }
  };

  const visibleColumns = getCustomFieldsForClient().slice(0, 3); // Show first 3 custom fields

  return (
    <SoftBox>
      <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox" sx={{ width: 48 }}>
                <Checkbox
                  indeterminate={selectedClients.length > 0 && selectedClients.length < clients.length}
                  checked={clients.length > 0 && selectedClients.length === clients.length}
                  onChange={handleSelectAll}
                />
              </TableCell>
              <TableCell sx={{ width: 260 }}>
                <SoftTypography variant="h6" fontWeight="bold">
                  Client
                </SoftTypography>
              </TableCell>
              <TableCell sx={{ width: 240 }}>
                <SoftTypography variant="h6" fontWeight="bold">
                  Email
                </SoftTypography>
              </TableCell>
              <TableCell sx={{ width: 160 }}>
                <SoftTypography variant="h6" fontWeight="bold">
                  Phone
                </SoftTypography>
              </TableCell>
              
              <TableCell sx={{ width: 120 }}>
                <SoftTypography variant="h6" fontWeight="bold">
                  Case Status
                </SoftTypography>
              </TableCell>
              <TableCell sx={{ width: 120 }}>
                <SoftTypography variant="h6" fontWeight="bold">
                  Created
                </SoftTypography>
              </TableCell>
              <TableCell align="center" sx={{ width: 96 }}>
                <SoftTypography variant="h6" fontWeight="bold">
                  Actions
                </SoftTypography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <SoftTypography variant="body2">Loading clients...</SoftTypography>
                </TableCell>
              </TableRow>
            ) : clients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <SoftTypography variant="body2" color="secondary">
                    No clients found
                  </SoftTypography>
                </TableCell>
              </TableRow>
            ) : (
              clients.map((client) => (
                <TableRow key={client.id} hover>
                  <TableCell padding="checkbox" sx={{ width: 48 }}>
                    <Checkbox
                      checked={selectedClients.includes(client.id!)}
                      onChange={() => handleSelectClient(client.id!)}
                    />
                  </TableCell>
                  <TableCell sx={{ width: 260 }}>
                    <SoftBox display="flex" alignItems="center">
                      <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                        {client.firstName.charAt(0)}{client.lastName.charAt(0)}
                      </Avatar>
                      <SoftBox>
                        <SoftTypography variant="button" fontWeight="medium">
                          {client.fullName}
                        </SoftTypography>
                        {client.tags.length > 0 && (
                          <SoftBox mt={0.5}>
                            {client.tags.slice(0, 2).map((tag, index) => (
                              <Chip 
                                key={index} 
                                label={tag} 
                                size="small" 
                                sx={{ mr: 0.5, fontSize: '0.7rem' }}
                              />
                            ))}
                            {client.tags.length > 2 && (
                              <Chip 
                                label={`+${client.tags.length - 2}`} 
                                size="small" 
                                variant="outlined"
                                sx={{ fontSize: '0.7rem' }}
                              />
                            )}
                          </SoftBox>
                        )}
                      </SoftBox>
                    </SoftBox>
                  </TableCell>
                  <TableCell sx={{ width: 240 }}>
                    <SoftTypography variant="body2">
                      {client.primaryEmail}
                    </SoftTypography>
                  </TableCell>
                  <TableCell sx={{ width: 160 }}>
                    <SoftTypography variant="body2">
                      {client.primaryPhone}
                    </SoftTypography>
                   </TableCell>
                  <TableCell sx={{ width: 120 }} align="center">
                    <SoftTypography variant="body2">
                      {client.clientStatus || 'Not Set'}
                    </SoftTypography>
                  </TableCell>
                  <TableCell sx={{ width: 120 }}>
                    <SoftTypography variant="body2">
                      {new Date(client.createdAt).toLocaleDateString('en-GB')}
                    </SoftTypography>
                  </TableCell>
                  <TableCell align="center" sx={{ width: 96 }}>
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, client)}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => {
          if (selectedClient) onViewClient(selectedClient);
          handleMenuClose();
        }}>
          <ViewIcon sx={{ mr: 1 }} fontSize="small" />
          View Details
        </MenuItem>
        <MenuItem onClick={() => {
          if (selectedClient) onEditClient(selectedClient);
          handleMenuClose();
        }}>
          <EditIcon sx={{ mr: 1 }} fontSize="small" />
          Edit Client
        </MenuItem>
        <MenuItem onClick={() => {
          if (selectedClient) handleStatusToggle(selectedClient);
        }}>
          {selectedClient?.isActive ? (
            <>
              <DeactivateIcon sx={{ mr: 1 }} fontSize="small" />
              Deactivate
            </>
          ) : (
            <>
              <ActivateIcon sx={{ mr: 1 }} fontSize="small" />
              Activate
            </>
          )}
        </MenuItem>
        <MenuItem 
          onClick={() => {
            if (selectedClient) onDeleteClient(selectedClient);
            handleMenuClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <DeleteIcon sx={{ mr: 1 }} fontSize="small" />
          Delete Client
        </MenuItem>
      </Menu>

      {/* Pagination - to be implemented in next step */}
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" mt={3}>
        <SoftTypography variant="body2" color="secondary">
          Showing {clients.length} of {pagination.totalCount} clients
        </SoftTypography>
        <SoftBox>
          {/* Pagination controls will be added here */}
        </SoftBox>
      </SoftBox>
    </SoftBox>
  );
};
