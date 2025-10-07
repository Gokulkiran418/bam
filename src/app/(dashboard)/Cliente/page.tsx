'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import Card from '@mui/material/Card';
import Tooltip from '@mui/material/Tooltip';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid2';
import SoftBox from '@/components/SoftBox';
import SoftButton from '@/components/SoftButton';
import SoftTypography from '@/components/SoftTypography';
import SoftInput from '@/components/SoftInput';
import SoftSelect from '@/components/SoftSelect';
import { ReactTable } from '@/components/reactTable';
import { ColumnDef, SortingState } from '@tanstack/react-table';
import { Toaster } from 'sonner';
import useSoftUIStore from '@/store/softUIStore';
import { useClientStore } from '@/store/clientStore';
import { useColumnStore } from '@/store/columnStore';
import { useCategoryStore } from '@/store/categoryStore';
import { useColumnPreferenceStore } from '@/store/columnPreferenceStore';
import { Client } from '@/service/clientService';
import SoftBadge from '@/components/SoftBadge';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import FilterIcon from '@mui/icons-material/FilterList';
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import MessageIcon from '@mui/icons-material/Message';
import Swal from 'sweetalert2';
// removed ClientDialog usage per new UX
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import RefreshIcon from '@mui/icons-material/Refresh';
import { ColumnCustomizerDialog } from '@/components/ColumnCustomizer/ColumnCustomizerDialog';
import { DynamicFieldCell } from '@/components/ColumnCustomizer/DynamicFieldCell';
import SettingsIcon from '@mui/icons-material/Settings';

export default function ClientsPage() {
  const router = useRouter();
  const { sidenavColor } = useSoftUIStore();
  const {
    clients,
    isLoading,
    pagination,
    fetchClients,
    updateSearchFilters,
    resetSearchFilters,
    error,
    clearError,
    setPage: setPageInStore,
    setLimit: setLimitInStore,
    deleteClient,
    searchFilters,
  } = useClientStore();
  const { columns, fetchColumns, getCustomFieldsForClient } = useColumnStore();
  const { fetchCategories, isLoading: isLoadingCategories } = useCategoryStore();
  const { 
    preferences, 
    availableFields, 
    fetchPreferences, 
    fetchAvailableFields,
    isLoading: isLoadingPreferences 
  } = useColumnPreferenceStore();

  const [sort, setSort] = useState<SortingState>([]);
  const [filter, setFilter] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [showColumnCustomizer, setShowColumnCustomizer] = useState(false);
  // Dialogs removed; navigation used instead
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  // Advanced filter local state (Soft components friendly)
  type Option = { value: string; label: string };
  const statusOptions: Option[] = [
    { value: '', label: 'All' },
    { value: 'Lead', label: 'Lead' },
    { value: 'Prospect', label: 'Prospect' },
    { value: 'Active', label: 'Active' },
    { value: 'Inactive', label: 'Inactive' },
  ];

  // Company filter options
  const companyFilterOptions: Option[] = [
    { value: 'my-company', label: 'My Company' },
    { value: 'all', label: 'All Companies' },
  ];

  const [statusOption, setStatusOption] = useState<Option | null>(null);
  const [companyFilterOption, setCompanyFilterOption] = useState<Option>(companyFilterOptions[0]); // Default to "My Company"

  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');

  // Map store pagination to AA-like props
  const page = pagination.page;
  const size = pagination.limit;
  const total = pagination.totalCount;
  const pages = pagination.totalPages;
  const start = clients.length > 0 ? (page - 1) * size + 1 : 0;
  const end = clients.length > 0 ? start + clients.length - 1 : 0;

  // Wrap store setters to match ReactTable Dispatch typings
  const setPage: React.Dispatch<React.SetStateAction<number>> = (updater) => {
    const next = typeof updater === 'function' ? (updater as (prev: number) => number)(page) : updater;
    setPageInStore(next);
  };
  const setSize: React.Dispatch<React.SetStateAction<number>> = (updater) => {
    const next = typeof updater === 'function' ? (updater as (prev: number) => number)(size) : updater;
    setLimitInStore(next);
  };

  const newSwal = Swal.mixin({
    customClass: {
      confirmButton: 'button button-success',
      cancelButton: 'button button-error',
    },
    buttonsStyling: false,
  });

  useEffect(() => {
    fetchColumns('Client');
    fetchCategories('Client');
    fetchPreferences('Client');
    fetchAvailableFields('Client');
  }, []);

  useEffect(() => {
    // Combined effect: refetch on filter/page/size/sort changes, but only after company filter is set
    // This prevents duplicate initial fetches
    if (companyFilterOption) {
      fetchClients({ 
        page, 
        limit: size, 
        search: filter, 
        companyFilter: companyFilterOption.value as 'my-company' | 'all' 
      });
    }
  }, [filter, page, size, sort, companyFilterOption]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      // sync store filters and table filter
      setFilter(localSearch);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [localSearch]);

  // Update search filters when company filter changes (but fetchClients is handled above)
  useEffect(() => {
    if (companyFilterOption) {
      updateSearchFilters({ companyFilter: companyFilterOption.value as 'my-company' | 'all' });
    }
  }, [companyFilterOption]);

  // show count for active filters (excluding free-text search)
  const activeFiltersCount = [
    statusOption?.value ? 1 : 0,
    dateFrom ? 1 : 0,
    dateTo ? 1 : 0,
    companyFilterOption?.value === 'all' ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  // No client-side filtering needed since case type field was removed
  const filteredClients = clients;

  const statusBadge = (client: Client) => {
    if (!client.isActive) {
      return (
        <SoftBadge variant="contained" color="secondary" size="xs" badgeContent="Inactive" />
      );
    }
    const statusColors: Record<string, any> = {
      Lead: 'info',
      Prospect: 'warning',
      Active: 'success',
      Inactive: 'error',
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

  const renderDynamicFieldValue = (value: any, dataType?: string) => {
    if (value === null || value === undefined || value === '') return '-';
    switch (dataType) {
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

  const visibleColumns = useMemo(() => getCustomFieldsForClient().slice(0, 3), [getCustomFieldsForClient]);

  const getInitials = (client: Client) => {
    const first = client.firstName?.trim().charAt(0) || client.fullName?.trim().split(' ')[0]?.charAt(0) || '';
    const last = client.lastName?.trim().charAt(0) || client.fullName?.trim().split(' ')[1]?.charAt(0) || '';
    return (first + last).toUpperCase();
  };

  // Helper function to render static column
  const renderStaticColumn = (config: any): ColumnDef<Client> => {
    switch (config.fieldKey) {
      case 'client':
        return {
          id: config.id,
          header: config.displayName,
          cell: (cell) => {
            const c = cell.row.original;
            return (
              <SoftBox display="flex" alignItems="center" sx={{ cursor: 'pointer' }} onClick={() => router.push(`/Cliente/${c.id}`)}>
                <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                  {getInitials(c)}
                </Avatar>
                <SoftBox>
                  <SoftTypography variant="button" fontWeight="medium">
                    {c.fullName}
                  </SoftTypography>
                  {c.tags.length > 0 && (
                    <SoftBox mt={0.5}>
                      {c.tags.slice(0, 2).map((tag, index) => (
                        <Chip key={index} label={tag} size="small" sx={{ mr: 0.5, fontSize: '0.7rem' }} />
                      ))}
                      {c.tags.length > 2 && (
                        <Chip label={`+${c.tags.length - 2}`} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                      )}
                    </SoftBox>
                  )}
                </SoftBox>
              </SoftBox>
            );
          },
        };

      case 'primaryEmail':
        return {
          id: config.id,
          header: config.displayName,
          cell: (cell) => {
            const c = cell.row.original;
            return (
              <SoftBox sx={{ cursor: 'pointer' }} onClick={() => router.push(`/Cliente/${c.id}`)}>
                <SoftTypography variant="body2">{c.primaryEmail}</SoftTypography>
              </SoftBox>
            );
          },
        };

      case 'primaryPhone':
        return {
          id: config.id,
          header: config.displayName,
          cell: (cell) => {
            const c = cell.row.original;
            return (
              <SoftBox sx={{ cursor: 'pointer' }} onClick={() => router.push(`/Cliente/${c.id}`)}>
                <SoftTypography variant="body2">{c.primaryPhone}</SoftTypography>
              </SoftBox>
            );
          },
        };

      case 'clientStatus':
        return {
          id: config.id,
          header: config.displayName,
          cell: (cell) => {
            const c = cell.row.original;
            return (
              <SoftBox display="flex" alignItems="center" justifyContent="center" sx={{ cursor: 'pointer' }} onClick={() => router.push(`/Cliente/${c.id}`)}>
                {statusBadge(c)}
              </SoftBox>
            );
          },
        };

      case 'createdAt':
        return {
          id: config.id,
          header: config.displayName,
          cell: (cell) => {
            const c = cell.row.original;
            return (
              <SoftTypography variant="body2" sx={{ cursor: 'pointer' }} onClick={() => router.push(`/Cliente/${c.id}`)}>
                {(() => {
                  const d = new Date(c.createdAt);
                  const dd = String(d.getDate()).padStart(2, '0');
                  const mm = String(d.getMonth() + 1).padStart(2, '0');
                  const yyyy = d.getFullYear();
                  return `${dd}/${mm}/${yyyy}`;
                })()}
              </SoftTypography>
            );
          },
        };

      case 'actions':
        return {
          id: config.id,
          header: () => (
            <SoftBox display="flex" alignItems="center" justifyContent="end">
              {config.displayName}
            </SoftBox>
          ),
          enableSorting: false,
          cell: (cell) => {
            const c = cell.row.original;
            return (
              <SoftBox display="flex" alignItems="center" justifyContent="end" gap={1}>
                <Tooltip title="Notes">
                  <SoftButton
                    variant="contained"
                    color="info"
                    iconOnly
                    size="small"
                    onClick={() => router.push(`/Cliente/${c.id}?tab=notes`)}
                  >
                    <NoteAltIcon />
                  </SoftButton>
                </Tooltip>
                <Tooltip title="Communication">
                  <SoftButton
                    variant="contained"
                    color="success"
                    iconOnly
                    size="small"
                    onClick={() => router.push(`/Cliente/${c.id}?tab=communication`)}
                  >
                    <MessageIcon />
                  </SoftButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <SoftButton
                    variant="contained"
                    color="error"
                    iconOnly
                    size="small"
                    onClick={() => {
                      newSwal
                        .fire({
                          title: 'Are you sure?',
                          text: `This will permanently delete ${c.fullName}. This action cannot be undone.`,
                          showCancelButton: true,
                          confirmButtonText: 'Yes, Delete',
                          cancelButtonText: 'No, Cancel',
                          reverseButtons: true,
                          showLoaderOnConfirm: true,
                          allowOutsideClick: () => !Swal.isLoading(),
                        })
                        .then(async (result) => {
                          if (result.isConfirmed) {
                            const ok = await deleteClient(c.id!);
                            if (!ok) return;
                            await fetchClients({ page, limit: size, search: filter });
                            newSwal.fire('Deleted!', 'The client has been permanently removed.', 'success');
                          }
                        });
                    }}
                  >
                    <DeleteIcon />
                  </SoftButton>
                </Tooltip>
              </SoftBox>
            );
          },
        };

      default:
        return {
          id: config.id,
          header: config.displayName,
          cell: () => <SoftTypography variant="body2">-</SoftTypography>,
        };
    }
  };

  // Helper function to render dynamic column
  const renderDynamicColumn = (config: any): ColumnDef<Client> => {
    // Find the column metadata to get dataType
    const columnMetadata = columns.find((col) => col.columnName === config.fieldKey);
    const dataType = columnMetadata?.dataType || 'string';

    return {
      id: config.id,
      header: config.displayName,
      cell: (cell) => {
        const client = cell.row.original;
        const value = client.dynamicFields?.[config.fieldKey];
        return (
          <DynamicFieldCell
            value={value}
            dataType={dataType}
            onClick={() => router.push(`/Cliente/${client.id}`)}
          />
        );
      },
    };
  };

  // Generate columns based on user preferences
  const cols = useMemo<ColumnDef<Client>[]>(() => {
    // If preferences not loaded yet, return empty array or show loading
    if (!preferences || preferences.length === 0) {
      // Return default columns as fallback
      return [
        renderStaticColumn({ id: 'client', fieldKey: 'client', displayName: 'Client' }),
        renderStaticColumn({ id: 'email', fieldKey: 'primaryEmail', displayName: 'Email' }),
        renderStaticColumn({ id: 'phone', fieldKey: 'primaryPhone', displayName: 'Phone' }),
        renderStaticColumn({ id: 'status', fieldKey: 'clientStatus', displayName: 'Case Status' }),
        renderStaticColumn({ id: 'created', fieldKey: 'createdAt', displayName: 'Created' }),
        renderStaticColumn({ id: 'actions', fieldKey: 'actions', displayName: 'Actions' }),
      ];
    }

    return preferences
      .filter((col) => col.isVisible)
      .sort((a, b) => a.order - b.order)
      .map((colConfig) => {
        if (colConfig.fieldType === 'static') {
          return renderStaticColumn(colConfig);
        } else {
          return renderDynamicColumn(colConfig);
        }
      });
  }, [preferences, clients, columns, newSwal]);

  return (
    <SoftBox sx={{ transform: 'scale(0.8)', transformOrigin: 'top left', width: '125%' }}>
      <Toaster richColors />
      
      {/* Error Alert */}
      {error && (
        <SoftBox mb={3}>
          <Alert 
            severity="error" 
            onClose={clearError}
            action={
              <Button color="inherit" size="small" onClick={() => fetchClients({ page, limit: size, search: filter })}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        </SoftBox>
      )}

      <SoftBox mb={3}>
        <Card>
          <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
            <SoftBox>
              <SoftTypography variant="h2" fontWeight="bold">
                Clientes
              </SoftTypography>
              <SoftTypography variant="h5" fontWeight="bold" color="text">
              Haga clic en un cliente para ver o editar detalles.
              </SoftTypography>
            </SoftBox>
            <SoftButton color={sidenavColor} variant="contained" size={'small'} component={Link} href={'/Cliente/create'}>
              Nuevo Cliente
            </SoftButton>
          </SoftBox>
          {/* Filters toolbar and advanced filters card */}
          <SoftBox p={3} pt={0}>
            <SoftBox mb={2} display="flex" justifyContent="flex-end">
              <SoftBox display="flex" alignItems="center" gap={1}>
                <SoftButton 
                  variant="outlined" 
                  color="secondary" 
                  onClick={() => setShowColumnCustomizer(true)} 
                  startIcon={<SettingsIcon />}
                >
                  Customize Columns
                </SoftButton>
                <SoftButton variant="outlined" color="info" onClick={() => setShowFilters(!showFilters)} startIcon={<FilterIcon />}>
                  Filters
                </SoftButton>
                {activeFiltersCount > 0 && (
                  <SoftBadge variant="contained" color="info" size="xs" badgeContent={activeFiltersCount} />
                )}
              </SoftBox>
            </SoftBox>
            <Card style={{ marginBottom: 16 }}>
              <SoftBox p={3}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography component="label" variant="caption" fontWeight="bold">
                        Search
                      </SoftTypography>
                    </SoftBox>
                    <SoftInput
                      placeholder="Search clients..."
                      value={localSearch}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocalSearch(e.target.value)}
                      icon={{ component: <SearchIcon />, direction: 'left' }}
                      size="small"
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography component="label" variant="caption" fontWeight="bold">
                        Company Filter
                      </SoftTypography>
                    </SoftBox>
                    <SoftBox display="flex" gap={1} alignItems="center">
                      <SoftSelect
                        placeholder="Select company filter"
                        value={companyFilterOption}
                        options={companyFilterOptions}
                        onChange={(opt: Option | null) => setCompanyFilterOption(opt || companyFilterOptions[0])}
                      />
                      <Tooltip title="Refresh client list">
                        <SoftButton
                          variant="outlined"
                          color="info"
                          iconOnly
                          size="small"
                          onClick={() => fetchClients({ page, limit: size, search: filter, companyFilter: companyFilterOption.value as 'my-company' | 'all' })}
                        >
                          <RefreshIcon />
                        </SoftButton>
                      </Tooltip>
                    </SoftBox>
                  </Grid>

                  {showFilters && (
                    <>
                      <Grid size={{ xs: 12, md: 3 }}>
                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                          <SoftTypography component="label" variant="caption" fontWeight="bold">
                            Case Status
                          </SoftTypography>
                        </SoftBox>
                        <SoftSelect
                          placeholder="All"
                          value={statusOption}
                          options={statusOptions}
                          isClearable
                          onChange={(opt: Option | null) => setStatusOption(opt)}
                        />
                      </Grid>
                      {/* Active State filter removed per request */}

                      <Grid size={{ xs: 12, md: 3 }}>
                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                          <SoftTypography component="label" variant="caption" fontWeight="bold">
                            Created From
                          </SoftTypography>
                        </SoftBox>
                        <SoftInput
                          type="date"
                          value={dateFrom}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDateFrom(e.target.value)}
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 3 }}>
                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                          <SoftTypography component="label" variant="caption" fontWeight="bold">
                            Created To
                          </SoftTypography>
                        </SoftBox>
                        <SoftInput
                          type="date"
                          value={dateTo}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDateTo(e.target.value)}
                          size="small"
                        />
                      </Grid>
                      <Grid size={12}>
                        <SoftBox display="flex" gap={2}>
                          <SoftButton
                            variant="contained"
                            color="info"
                            onClick={() => {
                          const finalSearch = localSearch;
                          setLocalSearch(finalSearch);
                          setFilter(finalSearch);
                              updateSearchFilters({
                                searchTerm: finalSearch,
                                clientStatus: statusOption?.value ?? '',
                                createdFrom: dateFrom ? new Date(dateFrom) : undefined,
                                createdTo: dateTo ? new Date(dateTo) : undefined,
                              });
                              fetchClients({ page: 1 });
                            }}
                          >
                            Apply Filters
                          </SoftButton>
                          <SoftButton
                            variant="outlined"
                            color="secondary"
                          onClick={() => {
                              resetSearchFilters();
                              setStatusOption(null);
                              setDateFrom('');
                              setDateTo('');
                              setLocalSearch('');
                              setFilter('');
                              setCompanyFilterOption(companyFilterOptions[0]); // Reset to "My Company"
                              fetchClients({ page: 1 });
                            }}
                          >
                            Clear Filters
                          </SoftButton>
                        </SoftBox>
                      </Grid>
                    </>
                  )}
                </Grid>
              </SoftBox>
            </Card>
          </SoftBox>
          <ReactTable<Client>
            data={filteredClients}
            columns={cols}
            loading={isLoading}
            pages={pages}
            page={page}
            size={size}
            start={start}
            end={end}
            total={total}
            setSize={setSize}
            sorting={sort}
            setPage={setPage}
            setSort={setSort}
            setFilter={setFilter}
          />
        </Card>
      </SoftBox>

      {/* Column Customizer Dialog */}
      <ColumnCustomizerDialog
        open={showColumnCustomizer}
        onClose={() => setShowColumnCustomizer(false)}
        entityType="Client"
      />
    </SoftBox>
  );
}
