'use client';
import { useEffect, useState } from "react";
//Soft UI
import SoftBox from "@/components/SoftBox";
import SoftAvatar from "@/components/SoftAvatar";
import SoftTypography from "@/components/SoftTypography";
import SoftSelect from "@/components/SoftSelect";
//Service
import { clientService } from "@/service/clientService";
//Types
import { Client } from "@/service/clientService";

interface ClientSelectorProps {
    selectedClient: Client | null;
    onClientSelect: (client: Client | null) => void;
}

interface ClientOption {
    value: string;
    label: string;
    client: Client;
}

const ClientSelector = ({ selectedClient, onClientSelect }: ClientSelectorProps) => {
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    useEffect(() => {
        const fetchAllClients = async () => {
            setIsLoading(true);
            try {
                // Fetch clients from all companies with a high limit to get all clients
                const response = await clientService.paginate({
                    companyFilter: 'all',
                    isActive: true,
                    limit: 1000 // High limit to get all clients
                });
                setClients(response.data);
            } catch (error) {
                console.error('Error fetching clients:', error);
                setClients([]);
            } finally {
                setIsLoading(false);
            }
        };
        
        fetchAllClients();
    }, []);
    
    const handleClientChange = (option: ClientOption | null) => {
        if (option) {
            onClientSelect(option.client);
        } else {
            onClientSelect(null);
        }
    };
    
    // Transform clients to react-select format
    const clientOptions: ClientOption[] = clients.map(client => ({
        value: client.id || '',
        label: `${client.firstName} ${client.lastName}`,
        client: client
    }));
    
    // Find selected option
    const selectedOption = selectedClient 
        ? clientOptions.find(option => option.value === selectedClient.id)
        : null;
    
    // Custom option component to show avatar and email
    const customOption = ({ data, innerProps }: any) => (
        <div {...innerProps} style={{ padding: '8px 16px', cursor: 'pointer' }}>
            <SoftBox display="flex" alignItems="center" width="100%">
                <SoftAvatar bgColor="info" size="sm">
                    {data.client.firstName?.[0] || 'C'}
                </SoftAvatar>
                <SoftBox ml={2} flex={1}>
                    <SoftTypography variant="button" fontWeight="bold">
                        {data.client.fullName || `${data.client.firstName} ${data.client.lastName}`}
                    </SoftTypography>
                    <SoftTypography variant="caption" color="text" display="block">
                        {data.client.primaryEmail}
                    </SoftTypography>
                </SoftBox>
            </SoftBox>
        </div>
    );
    
    // Custom value component to show selected client info
    const customValue = ({ data }: any) => (
        <SoftBox display="flex" alignItems="center">
            <SoftAvatar bgColor="info" size="sm">
                {data.client.firstName?.[0] || 'C'}
            </SoftAvatar>
            <SoftBox ml={2}>
                <SoftTypography variant="button" fontWeight="bold">
                    {data.client.fullName || `${data.client.firstName} ${data.client.lastName}`}
                </SoftTypography>
            </SoftBox>
        </SoftBox>
    );
    
    return (
        <SoftSelect
            value={selectedOption}
            onChange={handleClientChange}
            options={clientOptions}
            placeholder="Select a client..."
            isDisabled={isLoading}
            isLoading={isLoading}
            noOptionsMessage={() => "No clients found"}
            components={{
                Option: customOption,
                SingleValue: customValue
            }}
            isClearable
            isSearchable
            size="medium"
            menuPosition="fixed"
            menuPlacement="auto"
            maxMenuHeight={200}
            minMenuHeight={100}
            menuShouldScrollIntoView={true}
            menuShouldBlockScroll={false}
            closeMenuOnScroll={false}
            blurInputOnSelect={true}
            captureMenuScroll={true}
        />
    );
};

export default ClientSelector;
