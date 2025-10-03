+16195515710
In communication tab i want you to add buttons.

under each tab heading:
In SMS tab and whatsapp tab:
- Add "Go to Messages" button
- THis button goes to the Mensajes page.

under email tab heading:
In email tab:
- Add "Go to Email" button
- THis button goes to email page.


1.
- Since this page has more than 2000 lines of code,  I want you to first analyze the entire code for client detail page 

2.
- Then think about how to add it.

3. 
- Add the buttons



signalRStore.ts:

import { create } from 'zustand';
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { getCookie } from '@/actions/Cookies';
import { UserSession } from '@/models/UserSession';
import { Contact, PhoneNumber, Message } from '@/models';
//const [imagesLoaded, setImagesLoaded] = useState(0);
interface SignalR {
  connection: HubConnection | null;
  users: UserSession[];  
  error: string | null;
  startConnection: () => void;
  setUser: (user: UserSession[]) => void;
}
const useSignalRStore = create<SignalR>((set) => ({
  connection: null,
  users: [],
  error: null,
  startConnection: async () => {
    const jwt = await getCookie('jwt');
    const token = jwt ?? "";
    const newConnection = new HubConnectionBuilder()
      .withUrl('https://api.siscoma.com.mx/hubs/telnix', { accessTokenFactory: () => token })
      .configureLogging(LogLevel.Information)
      .withAutomaticReconnect()
      .build();
    newConnection.start().then(() => {
      console.log('Conectado al servidor de SignalR');
      return set(state => ({ loading: false, connection: newConnection, error: null }));
    }).catch((e) => {
      console.log('Error al conectar al servidor de SignalR', e);
      return set(state => ({ error: e.toString() }));
    });
  },
  setUser: (users) => set({ users }),
 
}));
export default useSignalRStore;

columnService.ts:
import apiClient from './apiClient';

// Types for dynamic column metadata
export interface ColumnMetadata {
  id?: string;
  entityType: string;
  companyId: string | null;
  columnName: string;
  displayName: string;
  dataType: string;
  isRequired: boolean;
  validationRules: ValidationRules;
  displayOrder: number;
  isActive: boolean;
  category: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ValidationRules {
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  selectOptions: string[];
  minValue?: number;
  maxValue?: number;
}

export interface ColumnMetadataCreateRequest {
  entityType: string;
  columnName: string;
  displayName: string;
  dataType: string;
  isRequired?: boolean;
  validationRules?: ValidationRules;
  displayOrder?: number;
  category?: string;
}

export interface ColumnMetadataUpdateRequest {
  id: string;
  displayName: string;
  isRequired?: boolean;
  validationRules?: ValidationRules;
  displayOrder?: number;
  isActive?: boolean;
  category?: string;
}

// Data types supported by dynamic columns
export const COLUMN_DATA_TYPES = {
  STRING: 'string',
  NUMBER: 'number',
  DATE: 'date',
  BOOLEAN: 'boolean',
  SELECT: 'select',
  PHONE: 'phone',
} as const;

export type ColumnDataType = typeof COLUMN_DATA_TYPES[keyof typeof COLUMN_DATA_TYPES];

// API Service for column metadata management
class ColumnService {
  private readonly baseURL = '/api/ColumnMetadata';

  async getColumnMetadata(entityType: string, includeInactive: boolean = false): Promise<ColumnMetadata[]> {
    const params = new URLSearchParams();
    if (includeInactive) params.append('includeInactive', 'true');

    const url = params.toString().length > 0
      ? `${this.baseURL}/GetByEntity/${entityType}?${params.toString()}`
      : `${this.baseURL}/GetByEntity/${entityType}`;
    const response = await apiClient.get(url);
    const data = Array.isArray(response.data) ? response.data : [];
    return data.map((raw) => this.normalizeColumn(raw));
  }

  async createColumn(data: ColumnMetadataCreateRequest): Promise<ColumnMetadata> {
    const response = await apiClient.post(`${this.baseURL}/Insert`, data);
    return this.normalizeColumn(response.data);
  }

  async updateColumn(data: ColumnMetadataUpdateRequest): Promise<ColumnMetadata> {
    const response = await apiClient.post(`${this.baseURL}/Update`, data);
    return this.normalizeColumn(response.data);
  }

  async deleteColumn(id: string, options?: { purgeValues?: boolean }): Promise<{ message: string; purgedCount?: number }> {
    const response = await apiClient.post(`${this.baseURL}/Delete`, { id, purgeValues: Boolean(options?.purgeValues) });
    return response.data;
  }

  async reorderColumns(columnIds: string[]): Promise<{ message: string }> {
    const response = await apiClient.post(`${this.baseURL}/Reorder`, { columnIds });
    return response.data;
  }

  // Helper method to validate dynamic field value against column metadata
  validateFieldValue(value: any, column: ColumnMetadata): { isValid: boolean; errorMessage?: string } {
    if (column.isRequired && (value === null || value === undefined || value === '')) {
      return { isValid: false, errorMessage: `${column.displayName} is required` };
    }

    if (value === null || value === undefined || value === '') {
      return { isValid: true }; // Empty values are valid for non-required fields
    }

    const rules = column.validationRules;

    switch (column.dataType) {
      case COLUMN_DATA_TYPES.STRING:
        if (typeof value !== 'string') {
          return { isValid: false, errorMessage: `${column.displayName} must be a string` };
        }
        if (rules.minLength && value.length < rules.minLength) {
          return { isValid: false, errorMessage: `${column.displayName} must be at least ${rules.minLength} characters` };
        }
        if (rules.maxLength && value.length > rules.maxLength) {
          return { isValid: false, errorMessage: `${column.displayName} must be no more than ${rules.maxLength} characters` };
        }
        if (rules.pattern && !new RegExp(rules.pattern).test(value)) {
          return { isValid: false, errorMessage: `${column.displayName} format is invalid` };
        }
        break;

      case COLUMN_DATA_TYPES.NUMBER:
        const numValue = Number(value);
        if (isNaN(numValue)) {
          return { isValid: false, errorMessage: `${column.displayName} must be a number` };
        }
        if (rules.minValue !== undefined && numValue < rules.minValue) {
          return { isValid: false, errorMessage: `${column.displayName} must be at least ${rules.minValue}` };
        }
        if (rules.maxValue !== undefined && numValue > rules.maxValue) {
          return { isValid: false, errorMessage: `${column.displayName} must be no more than ${rules.maxValue}` };
        }
        break;

      case COLUMN_DATA_TYPES.DATE:
        if (!(value instanceof Date) && !Date.parse(value)) {
          return { isValid: false, errorMessage: `${column.displayName} must be a valid date` };
        }
        break;

      case COLUMN_DATA_TYPES.BOOLEAN:
        if (typeof value !== 'boolean') {
          return { isValid: false, errorMessage: `${column.displayName} must be true or false` };
        }
        break;

      case COLUMN_DATA_TYPES.SELECT:
        if (rules.selectOptions.length > 0 && !rules.selectOptions.includes(value)) {
          return { isValid: false, errorMessage: `${column.displayName} must be one of: ${rules.selectOptions.join(', ')}` };
        }
        break;

      case COLUMN_DATA_TYPES.PHONE:
        // Basic phone validation - will be enhanced by react-phone-number-input
        if (typeof value !== 'string' || value.trim() === '') {
          if (column.isRequired) {
            return { isValid: false, errorMessage: `${column.displayName} is required` };
          }
        } else {
          // Basic format check for international phone numbers
          const phoneRegex = /^\+[1-9]\d{1,14}$/;
          if (!phoneRegex.test(value)) {
            return { isValid: false, errorMessage: `${column.displayName} must be a valid phone number` };
          }
        }
        break;
    }

    return { isValid: true };
  }

  // Helper method to get default value for a column type
  getDefaultValue(dataType: ColumnDataType): any {
    switch (dataType) {
      case COLUMN_DATA_TYPES.STRING:
      case COLUMN_DATA_TYPES.SELECT:
      case COLUMN_DATA_TYPES.PHONE:
        return '';
      case COLUMN_DATA_TYPES.NUMBER:
        return 0;
      case COLUMN_DATA_TYPES.DATE:
        return null;
      case COLUMN_DATA_TYPES.BOOLEAN:
        return false;
      default:
        return '';
    }
  }

  // Normalize a raw column from backend into our expected shapes
  private normalizeColumn(raw: any): ColumnMetadata {
    const normalizedRules = this.normalizeValidationRules(raw?.validationRules);
    const normalizedType = this.normalizeDataType(raw?.dataType);

    return {
      id: raw?.id,
      entityType: raw?.entityType ?? 'Client',
      companyId: raw?.companyId ?? null,
      columnName: String(raw?.columnName ?? '').trim(),
      displayName: String(raw?.displayName ?? '').trim(),
      dataType: normalizedType,
      isRequired: Boolean(raw?.isRequired),
      validationRules: normalizedRules,
      displayOrder: typeof raw?.displayOrder === 'number' ? raw.displayOrder : 0,
      isActive: raw?.isActive !== false,
      category: String(raw?.category ?? 'Others'),
      createdBy: raw?.createdBy ?? '',
      createdAt: raw?.createdAt ? new Date(raw.createdAt) : new Date(),
      updatedAt: raw?.updatedAt ? new Date(raw.updatedAt) : new Date(),
    } as ColumnMetadata;
  }

  private normalizeValidationRules(rawRules: any): ValidationRules {
    let rules: any = rawRules;

    // If backend sends JSON string, parse it safely
    if (typeof rules === 'string') {
      try {
        rules = JSON.parse(rules);
      } catch {
        rules = {};
      }
    }

    const selectOptionsRaw = rules?.selectOptions;
    let selectOptions: string[] = [];

    if (Array.isArray(selectOptionsRaw)) {
      selectOptions = selectOptionsRaw.map((opt: any) => {
        if (typeof opt === 'string') return opt;
        if (opt && typeof opt === 'object') {
          return String(opt.value ?? opt.label ?? '');
        }
        return String(opt ?? '');
      }).filter((s) => s !== '');
    } else if (typeof selectOptionsRaw === 'string' && selectOptionsRaw.trim().length > 0) {
      // CSV or JSON string fallback
      try {
        const parsed = JSON.parse(selectOptionsRaw);
        if (Array.isArray(parsed)) {
          selectOptions = parsed.map((v) => String(v));
        } else {
          selectOptions = selectOptionsRaw.split(',').map((s) => s.trim()).filter(Boolean);
        }
      } catch {
        selectOptions = selectOptionsRaw.split(',').map((s) => s.trim()).filter(Boolean);
      }
    }

    const normalized: ValidationRules = {
      minLength: typeof rules?.minLength === 'number' ? rules.minLength : undefined,
      maxLength: typeof rules?.maxLength === 'number' ? rules.maxLength : undefined,
      pattern: typeof rules?.pattern === 'string' ? rules.pattern : undefined,
      selectOptions,
      minValue: typeof rules?.minValue === 'number' ? rules.minValue : undefined,
      maxValue: typeof rules?.maxValue === 'number' ? rules.maxValue : undefined,
    };

    return normalized;
  }

  private normalizeDataType(dataType: any): ColumnDataType {
    const dt = String(dataType ?? '').toLowerCase();
    switch (dt) {
      case 'text':
      case 'string':
        return COLUMN_DATA_TYPES.STRING;
      case 'number':
        return COLUMN_DATA_TYPES.NUMBER;
      case 'date':
        return COLUMN_DATA_TYPES.DATE;
      case 'boolean':
      case 'yes/no':
      case 'yesno':
        return COLUMN_DATA_TYPES.BOOLEAN;
      case 'select':
      case 'select list':
      case 'selectlist':
      case 'dropdown':
        return COLUMN_DATA_TYPES.SELECT;
      case 'phone':
      case 'phone number':
      case 'phonenumber':
        return COLUMN_DATA_TYPES.PHONE;
      default:
        // Fallback to raw lowercased value if it matches our constants
        if ((Object.values(COLUMN_DATA_TYPES) as string[]).includes(dt)) {
          return dt as ColumnDataType;
        }
        return COLUMN_DATA_TYPES.STRING;
    }
  }
}

// Export singleton instance
export const columnService = new ColumnService();

columnService.ts categoryStore.ts clientService.ts