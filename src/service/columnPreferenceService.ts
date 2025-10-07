import apiClient from './apiClient';

export interface ColumnConfig {
  id: string;
  fieldType: 'static' | 'dynamic';
  fieldKey: string;
  displayName: string;
  isVisible: boolean;
  order: number;
}

export interface UserColumnPreferenceView {
  id?: string;
  userId: string;
  entityType: string;
  companyId: string;
  columnConfiguration: ColumnConfig[];
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StaticFieldOption {
  fieldKey: string;
  displayName: string;
  fieldType: 'static';
  isFixed: boolean;
}

export interface DynamicFieldOption {
  fieldKey: string;
  displayName: string;
  fieldType: 'dynamic';
  dataType: string;
  categoryName?: string;
  categoryId?: string;
}

export interface AvailableFieldsView {
  staticFields: StaticFieldOption[];
  dynamicFields: DynamicFieldOption[];
}

export interface SaveColumnPreferenceRequest {
  entityType: string;
  columnConfiguration: ColumnConfig[];
}

export const columnPreferenceService = {
  getUserPreferences: async (entityType: string): Promise<UserColumnPreferenceView> => {
    const response = await apiClient.get<UserColumnPreferenceView>(
      `/UserColumnPreferences/GetByEntity/${entityType}`
    );
    return response.data;
  },

  getAvailableFields: async (entityType: string): Promise<AvailableFieldsView> => {
    const response = await apiClient.get<AvailableFieldsView>(
      `/UserColumnPreferences/GetAvailableFields/${entityType}`
    );
    return response.data;
  },

  savePreferences: async (
    entityType: string,
    columnConfiguration: ColumnConfig[]
  ): Promise<UserColumnPreferenceView> => {
    const response = await apiClient.post<UserColumnPreferenceView>(
      '/UserColumnPreferences/Save',
      {
        entityType,
        columnConfiguration,
      } as SaveColumnPreferenceRequest
    );
    return response.data;
  },

  resetToDefaults: async (entityType: string): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.delete<{ success: boolean; message: string }>(
      `/UserColumnPreferences/ResetToDefault?entityType=${entityType}`
    );
    return response.data;
  },
};
