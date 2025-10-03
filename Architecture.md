# Telnix SMS – Messaging Platform Documentation

## Architecture Overview

### Backend

- **Framework & Technology**
  - **.NET 9 Core:** Latest version, Web API
  - **MongoDB:** NoSQL database, MongoDB.Driver
  - **JWT Authentication:** Bearer token-based security
  - **SignalR:** Real-time communication
  - **Swagger/OpenAPI:** API documentation

- **Project Structure**
  - `Controllers` – REST API endpoints, authorization
  - `Services` – Business logic, MongoDB operations
  - `Models` – Data entities with BSON attributes
  - `ManagerViews` – DTOs for API requests/responses
  - `Hubs` – SignalR hubs for real-time communication
  - `Adapters` – Integrations (Twilio, Telnyx, Gemini)
  - `Extensions` – Utility methods and helpers
  - `Filter` – Custom authorization attributes

- **Database Architecture**
  - 20+ MongoDB collections (Users, Roles, Messages, Campaigns, etc.)
  - Document-based, flexible schemas
  - Native BSON serialization
  - Optimized indexing

- **Service Layer Pattern**
  - Central `MongoDbService`
  - Per-entity services (UserService, RoleService, etc.)
  - Standard CRUD
  - Consistent pagination

- **Authentication & Authorization**
  - JWT Bearer tokens (stateless)
  - Role-based permissions
  - Claim-based authorization in JWT
  - Middleware route protection

- **API Design**
  - RESTful endpoints (GET, POST, PUT, DELETE)
  - Consistent patterns (pagination, search, sorting)
  - Standardized error handling
  - Strong response types

- **Real-time Features**
  - SignalR `TelnixHub` for messaging
  - UserConnectionManager for connections
  - Live notifications

- **External Integrations**
  - **Twilio API** – SMS/WhatsApp
  - **Telnyx API** – Alternative messaging provider
  - **MailKit** – IMAP/SMTP email
  - **Gemini AI** – AI content generation

- **Configuration Management**
  - AppSettings: DB, JWT, external APIs
  - MongoDB and external credentials in DB

- **File Management**
  - Document/media uploads
  - ZIP compression for bulk
  - Media validation

- **Security Features**
  - API Key for integrations
  - AES password encryption
  - Input model validation
  - CORS

- **Deployment Architecture**
  - Docker containerization (multi-stage builds)
  - Separate dev/prod configs
  - Health checks, structured logging

- **Performance Optimizations**
  - Async/await for non-blocking IO
  - Aggregation pipelines in MongoDB
  - Connection pooling
  - Caching strategies

- **Design Principle**
  - Follows clean architecture with strict separation of concerns
  - Scalable and maintainable for multi-tenant messaging

---

### Frontend

- **Framework & Technology**
  - **Next.js 15** (App Router)
  - **React 19**
  - **TypeScript**
  - **MUI (Material-UI):** Custom Soft UI theme
  - **SignalR Client**: Real-time messaging

- **Project Structure**
  - `App Router` – File-based routing
  - `Components` – Soft UI components
  - `Layouts` – Dashboard/auth layouts
  - `Pages` – Route-specific
  - `Store` – State (Zustand)
  - `Service` – API integration layer
  - `Models` – Types and interfaces
  - `Tools` – Utilities

- **State Management**
  - Multiple stores (auth, signalR, SMS, soft UI)
  - Zustand for lightweight state

- **Component Architecture**
  - SoftBox, SoftButton, SoftTypography, SoftInput, SoftSelect, SoftTable, SoftAlert, SoftBadge, SoftAvatar
  - Dashboard layouts (sidebar, navbar)
  - Page Components (feature-specific)

- **Routing & Navigation**
  - File-based (Next.js)
  - Protected and dynamic routes
  - Nested layouts

- **Authentication System**
  - JWT cookies (HTTP-only)
  - Middleware route protection
  - Role-based and permission navigation
  - Auto-redirect on unauthorized

- **API Integration**
  - Axios for HTTP
  - Custom `useAxios` hooks
  - Service layer by feature
  - Central error handling

- **Real-time Features**
  - SignalR real-time messaging
  - WebSocket for live updates
  - Automatic reconnection
  - Real-time event handling

- **UI/UX Design**
  - Responsive, mobile-first
  - Dark/Light themes
  - Custom Material Icons
  - Loading skeletons/spinners
  - Toast notifications (Sonner)

- **Data Management**
  - React Table: Sorting, filtering, pagination
  - React Hook Form for validation
  - Drag-and-drop file uploads
  - Charts and graphs

- **Performance Optimizations**
  - Code splitting, lazy loading
  - Next.js Image optimization
  - Bundle optimization (tree shaking)
  - Caching (browser/CDN)

- **Development Features**
  - Hot reload
  - TypeScript, ESLint
  - Playwright E2E testing

- **Deployment**
  - Static generation
  - Docker containers
  - Environment variables
  - CDN integration

- **Security Features**
  - CSRF, XSS prevention
  - Secure HTTP-only cookies
  - Form input sanitization

- **Accessibility**
  - ARIA labels for screen readers
  - Full keyboard navigation
  - WCAG color contrast
  - Proper focus management

- **Internationalization**
  - Multi-language support
  - RTL, locale formatting

- **Design Principle**
  - Modern React/Next.js patterns, emphasis on performance, accessibility, and developer experience

---

## API Controller Overview

### Authentication
- `POST /api/Auth/Login`
- `POST /api/Auth/Unlock`

### Users
- `GET /api/Users/Paginate`
- `GET /api/Users/{username}`
- `POST /api/Users/Insert`
- `POST /api/Users/Update`
- `POST /api/Users/UpdatePassword`
- `POST /api/Users/UpdatePhoneNumber`
- `POST /api/Users/Delete`
- `POST /api/Users/Disabled`
- `POST /api/Users/Active`

### Twilio Integration
- `POST /api/Twilio/SMS/Webhook`
- `POST /api/Twilio/WhatsApp/Webhook`
- `POST /api/Twilio/Whatsapp/Template/Send`
- `POST /api/Twilio/Whatsapp/Send`
- `POST /api/Twilio/SMS/Send`
- `GET /api/Twilio/Whatsapp/Contacts/{phone}`
- `GET /api/Twilio/Whatsapp/Get`
- `GET /api/Twilio/Whatsapp/Templates`

### Telnyx Integration
- `POST /api/Telnyx/Webhook`
- `GET /api/Telnyx/Contacts/{phone}`
- `GET /api/Telnyx/Get`
- `POST /api/Telnyx/Send`
- `GET /api/Telnyx/GetVideoFromUrl`

### Campaigns
- `GET /api/Campaign/Paginate`
- `GET /api/Campaign/Get/{id}`
- `GET /api/Campaign/Cotejar/{id}`

### Email
- `GET /api/Email/Folders`
- `GET /api/Email/Sync`
- `GET /api/Email/Paginate`
- `POST /api/Email/Read/{id}`
- `POST /api/Email/Send`

### Leads
- `GET /api/Lead/Paginate`
- `POST /api/Lead/Insert`
- `POST /api/Lead/Upload/Add/{id}`
- `POST /api/Lead/Upload/{id}`
- `POST /api/Lead/File/Delete/{id}`
- `GET /api/Lead/Download/{id}`
- `POST /api/Lead/Update`
- `POST /api/Lead/Delete`
- `POST /api/Lead/Disabled`
- `POST /api/Lead/Active`
- `GET /api/Lead/{id}`
- `POST /api/Lead/Recived/{id}`

### Phone Numbers
- `GET /api/PhoneNumbers/Companies/{id}`
- `GET /api/PhoneNumbers/Paginate`
- `POST /api/PhoneNumbers/Delete`
- `POST /api/PhoneNumbers/Disabled`
- `POST /api/PhoneNumbers/Active`
- `POST /api/PhoneNumbers/Insert`
- `POST /api/PhoneNumbers/Update`
- `GET /api/PhoneNumbers/{phone}`
- `GET /api/PhoneNumbers/GetByCurrentUser`

### WhatsApp Status
- `GET /api/WhatsappStatus/Get/{phone}`
- `POST /api/WhatsappStatus/Insert`

### WhatsApp Notes
- `GET /api/WhatsappNotes/Get/{phone}`
- `POST /api/WhatsappNotes/Insert`
- `POST /api/WhatsappNotes/Delete/{id}`

### WhatsApp Template
- `GET /api/WhatsappTemplate/Paginate`
- `POST /api/WhatsappTemplate/Insert`
- `POST /api/WhatsappTemplate/Delete`
- `POST /api/WhatsappTemplate/Update`
- `GET /api/WhatsappTemplate/Get/{id}`
- `GET /api/WhatsappTemplate/Get/Role`
- `POST /api/WhatsappTemplate/Disabled`
- `POST /api/WhatsappTemplate/Active`

### Other Controllers
- **StateController**: `GET /api/State/All`
- **CountriesController**: `GET /api/Countries/All`
- **RoutesController**: `GET /api/Routes/All`
- **IaController**: `POST /api/Ia/generate`
- **HomeController**: `GET /` _(API health check)_

#### Additional
- **AA, PI, WC Controllers:** Entity CRUD
- **Companies, Groups, Roles, Prospectuses, Configuration**: CRUD and management
- **Contacts, BlackList, Permissions**
- **FormTemplate**: CRUD and management

_All controllers follow consistent REST patterns, JWT authentication, and pagination._

---

## Client Management System

### Overview
- **Feature:** Comprehensive client/contact management system with CRM capabilities
- **Purpose:** Manage client profiles, documents, custom fields, and case tracking
- **Entity Type:** Client (with dynamic field support and document management)

### Route Structure
- **`/Cliente`** – Main client listing page with search, filters, and pagination
- **`/Cliente/create`** – Create new client form (full-page dialog experience)
- **`/Cliente/[id]`** – Client detail view with inline editing capabilities
- **`/Cliente/[id]/edit`** – Dedicated edit page for client modifications

### Core Features

#### Client Data Model
- **Basic Fields:** firstName, lastName, primaryEmail, primaryPhone, clientStatus, tags
- **Dynamic Fields:** Configurable custom fields with validation rules
- **Document Management:** File upload/download with progress tracking
- **Status Tracking:** Lead → Prospect → Active → Inactive workflow
- **Company Association:** Multi-tenant support with company filtering

#### Search & Filtering
- **Text Search:** Real-time search across client names, emails, and custom fields
- **Status Filtering:** Filter by client status (Lead, Prospect, Active, Inactive)
- **Date Range:** Created date filtering with date pickers
- **Company Filter:** Toggle between "My Company" and "All Companies"
- **Active State:** Filter by active/inactive status

#### Pagination & Performance
- **Server-side Pagination:** Configurable page size (default: 10)
- **Efficient Loading:** Async data fetching with loading states
- **Optimized Queries:** MongoDB aggregation with proper indexing
- **Real-time Updates:** Automatic refresh after CRUD operations

### User Experience Features

#### Inline Editing
- **Seamless Transitions:** Switch between view and edit modes
- **Field Validation:** Real-time validation with error highlighting
- **Auto-save Ready:** Form state management for unsaved changes
- **Phone Input:** International phone number input with country selection

#### Document Management
- **Drag & Drop:** File upload with visual feedback
- **Progress Tracking:** Upload progress bars and status indicators
- **File Validation:** Size limits, type restrictions, error handling
- **Bulk Operations:** Multiple file upload with individual status tracking
- **Preview & Download:** Document viewing and download capabilities

#### Responsive Design
- **Mobile-First:** Optimized for all screen sizes
- **Touch-Friendly:** Large touch targets and intuitive gestures
- **Accessibility:** ARIA labels, keyboard navigation, screen reader support

### Technical Implementation

#### State Management
- **Zustand Store:** Centralized client state with actions
- **Optimistic Updates:** Immediate UI feedback with error rollback
- **Cache Management:** Smart data refresh and synchronization
- **Error Handling:** Comprehensive error states and recovery

#### API Integration
- **RESTful Endpoints:** Standardized CRUD operations
- **File Upload:** Multipart form data with progress tracking
- **Error Mapping:** Backend error codes to user-friendly messages
- **Retry Logic:** Automatic retry for failed operations

#### Component Architecture
- **Reusable Components:** SoftBox, SoftButton, SoftTypography
- **Dynamic Rendering:** Field renderers based on data types
- **Form Validation:** Client-side validation with server-side verification
- **Loading States:** Skeleton loaders and progress indicators

### Data Types & Validation

#### Field Types Supported
- **Text:** String inputs with length validation
- **Number:** Numeric inputs with range validation
- **Date:** Date pickers with format validation
- **Boolean:** Toggle switches for yes/no fields
- **Select:** Dropdown menus with predefined options
- **Phone:** International phone number with country codes

#### Validation Rules
- **Required Fields:** Mandatory field enforcement
- **Format Validation:** Email, phone, date format checking
- **Length Limits:** Min/max character constraints
- **Pattern Matching:** Regex-based validation rules
- **Custom Logic:** Business rule validation

### Integration Points

#### Messaging Systems
- **SMS Integration:** Client phone numbers for SMS campaigns
- **WhatsApp Integration:** Contact synchronization with messaging
- **Email Integration:** Client email for email campaigns

#### User Management
- **Role-Based Access:** Permission-based client operations
- **Audit Trail:** Track who created/modified clients
- **Company Isolation:** Multi-tenant data separation

### Error Handling & Recovery

#### User Experience
- **Graceful Degradation:** Continue working with partial failures
- **Clear Messages:** User-friendly error descriptions
- **Recovery Options:** Retry mechanisms and alternative paths
- **Validation Feedback:** Immediate field-level error display

#### System Resilience
- **Network Retry:** Automatic retry for transient failures
- **Data Consistency:** Rollback mechanisms for failed operations
- **Offline Support:** Form persistence during connectivity issues

---

## Admin Management System

### Overview
- **Feature:** Administrative interface for system configuration and customization
- **Purpose:** Manage dynamic fields, categories, and system-wide configurations
- **Access Level:** Admin users only with elevated permissions

### Core Admin Features

#### Dynamic Field Management
- **Field Creation:** Add custom fields with configurable data types and validation rules
- **Field Types:** Text, Number, Date, Boolean, Select List, Phone Number
- **Validation Rules:** Min/max length, value ranges, pattern matching, required fields
- **Field Organization:** Group fields by categories for better organization
- **Global Impact:** Changes affect all users across the platform

#### Category Management
- **Category Creation:** Create organizational groups for custom fields
- **Entity Association:** Categories linked to specific entities (Client, Lead, Prospectus)
- **Display Ordering:** Configurable field ordering within categories
- **Active/Inactive Status:** Toggle category availability without data loss

#### System Configuration
- **Column Metadata:** Manage dynamic column definitions for data tables
- **Field Validation:** Configure business rules and validation constraints
- **Display Customization:** Control how fields appear in forms and tables
- **Multi-tenant Support:** Company-specific field configurations

### Technical Implementation

#### State Management
- **Column Store:** Centralized management of dynamic field metadata
- **Category Store:** Hierarchical organization of field categories
- **Real-time Updates:** Changes propagate immediately across all components
- **Event System:** Custom events for cross-component communication

#### Data Persistence
- **MongoDB Storage:** Flexible schema for dynamic field definitions
- **Validation Rules:** JSON-based rule storage with type safety
- **Category Relationships:** Referential integrity between fields and categories
- **Audit Trail:** Track field creation, modification, and deletion

#### User Experience
- **Admin Dashboard:** Centralized configuration interface
- **Form Validation:** Real-time validation feedback during field creation
- **Drag & Drop:** Intuitive field ordering and organization
- **Bulk Operations:** Efficient management of multiple fields

### Integration Points

#### Client Management
- **Dynamic Forms:** Admin-configured fields automatically appear in client forms
- **Validation Enforcement:** Business rules applied consistently across all users
- **Field Rendering:** Automatic field type detection and appropriate input controls
- **Data Persistence:** Dynamic field values stored with client records

#### User Interface
- **Responsive Design:** Admin interface optimized for all screen sizes
- **Accessibility:** ARIA labels and keyboard navigation support
- **Error Handling:** Comprehensive validation and user feedback
- **Success Notifications:** Real-time feedback for configuration changes

---

## Backend API Implementation

### Client Management Endpoints

#### Core Client Operations
- **`GET /api/Clients/Paginate`** – Server-side pagination with search, filters, and company scoping
- **`GET /api/Clients/{id}`** – Retrieve client by ID with optional company filtering
- **`POST /api/Clients/Create`** – Create new client with validation and company association
- **`POST /api/Clients/Update`** – Update client information with audit trail
- **`POST /api/Clients/Delete/{id}`** – Hard delete client with file cleanup
- **`POST /api/Clients/SetActiveStatus/{id}`** – Toggle client active/inactive status

#### Document Management
- **`POST /api/Clients/Upload/{id}`** – Multi-file upload with validation (max 10 files, 100MB total)
- **`POST /api/Clients/Upload/Delete/{id}`** – Remove documents with physical file cleanup
- **`GET /api/Clients/Download/{id}`** – Download documents with range processing support

#### Search & Filtering
- **Query Parameters:** page, limit, search, clientStatus, isActive, createdFrom, createdTo, tags, allCompanies
- **Company Scoping:** Automatic company isolation with global override option
- **Real-time Search:** MongoDB regex search across names, emails, and phone numbers

### Dynamic Field Management Endpoints

#### Column Metadata Operations
- **`GET /api/ColumnMetadata/GetByEntity/{entityType}`** – Retrieve fields by entity with company filtering
- **`POST /api/ColumnMetadata/Insert`** – Create custom fields with validation rules
- **`POST /api/ColumnMetadata/Update`** – Modify field properties and validation
- **`POST /api/ColumnMetadata/Delete`** – Remove fields with optional value purging
- **`POST /api/ColumnMetadata/Reorder`** – Update field display ordering

#### Field Configuration
- **Data Types:** string, number, date, boolean, select, phone
- **Validation Rules:** min/max length, value ranges, patterns, select options
- **Category Association:** Link fields to organizational categories
- **Global Scope:** Fields available across all companies and users

### Category Management Endpoints

#### Category Operations
- **`GET /api/Category/All`** – Retrieve all active categories
- **`GET /api/Category/GetByEntity/{entityType}`** – Get categories for specific entity
- **`GET /api/Category/{id}`** – Retrieve category by ID
- **`POST /api/Category/Create`** – Create new category with entity association
- **`POST /api/Category/Update`** – Modify category properties
- **`POST /api/Category/Delete/{id}`** – Remove category (only if no associated fields)
- **`POST /api/Category/Reorder`** – Update category display ordering

#### Category Features
- **Entity Association:** Categories linked to Client, Lead, Prospectus entities
- **Field Relationships:** Automatic field category updates on category changes
- **Validation:** Prevent deletion of categories with active fields
- **Naming Convention:** Automatic lowercase conversion with underscore replacement

### Backend Architecture Details

#### Data Models
- **Client Model:** BSON serialization with dynamic fields dictionary
- **ColumnMetadata Model:** Flexible validation rules with JSON storage
- **Category Model:** Hierarchical organization with display ordering
- **ManagerViews:** Clean DTOs for API responses with validation attributes

#### Service Layer Implementation
- **ClientService:** CRUD operations with file management and company scoping
- **ColumnMetadataService:** Dynamic field management with category integration
- **CategoryService:** Category operations with field relationship management
- **MongoDB Integration:** Native driver with optimized queries and indexing

#### Security & Validation
- **JWT Authentication:** Claim-based authorization with user and company context
- **Input Validation:** Data annotations and custom validation rules
- **Company Isolation:** Automatic company scoping with admin override options
- **Audit Trail:** Track creation, modification, and deletion with user attribution

#### Performance Features
- **MongoDB Aggregation:** Efficient queries with proper indexing
- **Async Operations:** Non-blocking I/O throughout the service layer
- **File Management:** Optimized upload/download with progress tracking
- **Connection Pooling:** MongoDB driver optimization for concurrent requests

#### Error Handling
- **Structured Responses:** Consistent error format with HTTP status codes
- **Validation Errors:** Detailed field-level error messages
- **Business Logic:** Custom exceptions for domain-specific validation
- **Logging:** Comprehensive error logging with context information

---

## Client Notes Feature

### Overview
The Client Notes feature provides a collaborative note-taking system within the client management interface, allowing users to create, view, edit, and delete notes associated with specific clients. Notes support real-time collaboration through SignalR and include comprehensive metadata tracking.

### Feature Architecture

#### Core Components
- **Notes Tab**: Integrated into the Client details page, positioned before the "Documentos" tab
- **Split-View Interface**: Left panel shows paginated notes table, right panel displays note details or edit form
- **Real-time Updates**: SignalR integration for live collaboration across multiple users
- **Creator Permissions**: Only note creators can edit or delete their notes

#### User Experience Flow
1. **Navigation**: User selects a client and navigates to the Notes tab
2. **Viewing**: Left panel displays paginated table of notes with search and filtering
3. **Selection**: Clicking a note row loads full details in the right panel
4. **Creation**: Add new notes via form in the right panel
5. **Editing**: Edit controls appear for note creators only
6. **Real-time**: Changes are immediately visible to all users viewing the client

### Backend Implementation

#### Data Models

**ClientNote Model** (`api/api/Models/ClientNote.cs`)
```csharp
public class ClientNote
{
    public string Id { get; set; } = string.Empty;
    public string CompanyId { get; set; } = string.Empty;
    public string ClientId { get; set; } = string.Empty;
    public string UserId { get; set; } = string.Empty;
    public string Regarding { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public RecordManagerSnapshot RecordManager { get; set; } = new();
    public ShareWithSnapshot ShareWith { get; set; } = new();
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public bool IsActive { get; set; }
}

public class RecordManagerSnapshot
{
    public string UserId { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
}

public class ShareWithSnapshot
{
    public string CompanyId { get; set; } = string.Empty;
    public string CompanyName { get; set; } = string.Empty;
}
```

**ManagerViews** (`api/api/ManagerViews/ClientNotesView.cs`)
- `CreateNoteRequest`: Input validation for note creation
- `UpdateNoteRequest`: Input validation for note updates
- `NoteTableItem`: List view with pagination support
- `NoteDetail`: Full note details including metadata
- `NotePaginateView`: Standardized pagination response

#### Service Layer

**ClientNotesService** (`api/api/Services/ClientNotesService.cs`)
- **Dependencies**: `IMongoDatabase`, `ILogger<ClientNotesService>`, `MongoDbService`
- **Key Methods**:
  - `PaginateAsync()`: Retrieves paginated notes with real user/company data
  - `GetAsync()`: Fetches individual note details
  - `CreateAsync()`: Creates new notes with metadata
  - `UpdateByCreatorAsync()`: Updates notes (creator-only)
  - `SoftDeleteByCreatorAsync()`: Soft deletes notes (creator-only)

**Data Retrieval Strategy**
- **User Data**: Fetched via `_db.User.GetById(note.UserId)` for real-time accuracy
- **Company Data**: Retrieved from embedded `user.Company` object
- **Fallback Values**: "Unknown User" and "Unknown Company" for missing data

#### API Endpoints

**ClientNotesController** (`api/api/Controllers/ClientNotesController.cs`)

**Authentication & Authorization**
- **JWT Required**: All endpoints require valid JWT token
- **Claim Extraction**: User ID from `ClaimTypes.Sid`, Company ID from `ClaimTypes.GroupSid`
- **Creator Validation**: Updates/deletes restricted to note creators

**REST Endpoints**
- **`GET /api/ClientNotes/Paginate`**: Retrieve paginated notes with search/filtering
  - Query Parameters: `clientId`, `page`, `limit`
  - Response: `NotePaginateView` with pagination metadata
- **`GET /api/ClientNotes/{id}`**: Get individual note details
  - Response: `NoteDetail` with full note content and metadata
- **`POST /api/ClientNotes/Create`**: Create new note
  - Request Body: `CreateNoteRequest` with validation
  - Response: `{ id: string }` with new note ID
- **`POST /api/ClientNotes/Update/{id}`**: Update existing note
  - Request Body: `UpdateNoteRequest` with validation
  - Creator-only access control
- **`POST /api/ClientNotes/Delete/{id}`**: Soft delete note
  - Creator-only access control
  - Sets `IsActive = false` for data retention

**Input Validation**
- **Regarding Field**: 1-200 characters, required
- **Content Field**: Required, no length restrictions
- **Client ID**: Valid ObjectId format validation
- **User Authentication**: JWT token validation and claim extraction

#### Real-time Communication

**SignalR Integration**
- **Hub**: `TelnixHub` (`api/api/Hubs/TelnixHub.cs`)
- **Client Groups**: `client:{clientId}` for client-specific notifications
- **Events**:
  - `NoteCreated`: Broadcasts to all users viewing the client
  - `NoteUpdated`: Notifies all users of note modifications
  - `NoteDeleted`: Alerts users of note removal

**Hub Methods**
- `JoinClientGroup(string clientId)`: Subscribe to client-specific updates
- `LeaveClientGroup(string clientId)`: Unsubscribe from updates
- `BroadcastNoteCreated/Updated/Deleted`: Send notifications to relevant groups

**Notifier Service**
- **Interface**: `ITelnixHubNotifier` (`api/api/Hubs/ITelnixHubNotifier.cs`)
- **Implementation**: `TelnixHubNotifier` (`api/api/Hubs/TelnixHubNotifier.cs`)
- **Integration**: Injected into `ClientNotesController` for event broadcasting

#### Database Operations

**MongoDB Collections**
- **Collection Name**: `client_notes`
- **Indexes**: Compound indexes on `CompanyId`, `ClientId`, `IsActive`, `CreatedAt`
- **Data Relationships**: Links to `users` and `companies` collections

**Query Patterns**
- **Filtering**: Company isolation, client scoping, active notes only
- **Sorting**: Newest first (`CreatedAt DESC`)
- **Pagination**: Skip/limit with total count
- **Projections**: Optimized data retrieval for list vs. detail views

### Frontend Implementation

#### Component Structure

**NotesTab Component** (`telnix-client/src/app/(dashboard)/Cliente/[id]/page.tsx`)
- **Props**: `clientId: string`
- **State Management**: Zustand store integration
- **Layout**: Horizontal split with responsive design

**UI Components**
- **Left Panel**: Notes table with search, filtering, and pagination
- **Right Panel**: Note details view or add/edit form
- **Search**: Filter by "regarding" text and creator username
- **Date Range**: Filter by creation date range
- **Actions**: Create, edit, delete (creator-only)

#### State Management

**Notes Store** (`telnix-client/src/store/notesStore.ts`)
- **State**: Notes list, selected note, loading states, pagination, errors
- **Actions**:
  - `load()`: Fetch paginated notes from API
  - `select()`: Select note for detailed view
  - `add()`: Create new note
  - `update()`: Modify existing note
  - `remove()`: Soft delete note
  - `clearError()`: Reset error state

**API Integration**: `clientNotesService` for HTTP operations
**Error Handling**: Custom `ApiError` and `ValidationError` classes
**Retry Logic**: `withRetry` and `withCreateRetry` for resilience

#### API Client Service

**ClientNotes Service** (`telnix-client/src/service/clientNotes.ts`)
- **Base URL**: Dynamic construction for development/production
- **HTTP Methods**: GET, POST with proper error mapping
- **TypeScript Types**: Full type safety matching backend DTOs
- **Response Handling**: Normalized pagination response for casing compatibility

**Service Methods**
- `paginate()`: GET `/api/ClientNotes/Paginate`
- `get()`: GET `/api/ClientNotes/{id}`
- `create()`: POST `/api/ClientNotes/Create`
- `update()`: POST `/api/ClientNotes/Update/{id}`
- `remove()`: POST `/api/ClientNotes/Delete/{id}`

#### SignalR Integration

**SignalR Store** (`telnix-client/src/store/signalRStore.ts`)
- **Connection Management**: Automatic reconnection and error handling
- **Dynamic URL**: Adapts to current environment (localhost:5205 for development)
- **Authentication**: JWT token integration for secure connections

**Real-time Event Handling**
- **Event Listeners**: `NoteCreated`, `NoteUpdated`, `NoteDeleted`
- **Group Management**: Join/leave client-specific groups
- **State Updates**: Trigger store actions for immediate UI updates
- **Race Condition Prevention**: `isCreating` flag to avoid duplicate updates

#### User Interface Components

**MUI Integration**
- **SoftBox**: Layout containers with consistent spacing
- **SoftButton**: Action buttons with loading states
- **SoftTypography**: Text elements with consistent styling
- **SoftInput**: Form inputs with validation
- **TextField**: Rich text input for note content
- **Alert**: Error and success message display

**Responsive Design**
- **Grid System**: MUI Grid2 for responsive layouts
- **Breakpoints**: Mobile-first approach with tablet/desktop optimization
- **Flexbox**: Flexible layouts that adapt to content

### Security Features

#### Access Control
- **JWT Authentication**: All API endpoints require valid tokens
- **Creator Permissions**: Only note creators can modify their notes
- **Company Isolation**: Notes are scoped to user's company
- **Input Validation**: Server-side validation for all inputs

#### Data Protection
- **Soft Delete**: Notes are marked inactive rather than physically removed
- **Audit Trail**: Creation and modification timestamps tracked
- **User Attribution**: All actions linked to authenticated user
- **Company Scoping**: Automatic isolation between different companies

### Performance Optimizations

#### Backend
- **Async Operations**: Non-blocking I/O throughout the stack
- **MongoDB Indexing**: Optimized queries with compound indexes
- **Projection Queries**: Minimal data transfer for list views
- **Connection Pooling**: Efficient database connection management

#### Frontend
- **Lazy Loading**: Notes loaded on-demand with pagination
- **State Management**: Efficient Zustand store with minimal re-renders
- **SignalR Optimization**: Client-specific groups for targeted updates
- **Error Boundaries**: Graceful error handling without app crashes

### Error Handling

#### Backend Error Responses
- **HTTP Status Codes**: Proper REST status codes (200, 400, 401, 403, 500)
- **Validation Errors**: Detailed field-level error messages
- **Business Logic Errors**: Custom error messages for domain violations
- **Structured Logging**: Comprehensive error logging with context

#### Frontend Error Handling
- **User-Friendly Messages**: Translated error messages via `toUserMessage`
- **Retry Logic**: Automatic retry for transient failures
- **Fallback UI**: Graceful degradation when services unavailable
- **Error Boundaries**: React error boundaries for component-level error isolation

### Testing & Validation

#### Backend Testing
- **Input Validation**: Comprehensive validation of all request parameters
- **Permission Testing**: Creator-only access control validation
- **Integration Testing**: MongoDB operations and SignalR notifications
- **Error Scenarios**: Edge cases and error condition handling

#### Frontend Testing
- **Component Rendering**: NotesTab component rendering and state management
- **API Integration**: Service layer and store integration testing
- **SignalR Events**: Real-time update handling and UI synchronization
- **User Interactions**: Form submission, note selection, and CRUD operations

---

## Project Summary

- **Platform:** Multi-tenant B2B Messaging Platform
- **Channels:** SMS, WhatsApp, Email
- **Components:** CRM, campaigns, analytics, user management, AI, file handling, client management, admin configuration
- **Stack:** Next.js, React, TypeScript, MUI, .NET 9 Core, MongoDB, Docker
- **Business Features:** Company management, blacklist, tracked messaging, scalable pagination, filtering, search, comprehensive client CRM, dynamic field configuration
- **Backend:** RESTful .NET 9 API with MongoDB, JWT authentication, and dynamic field system

---

**End of documentation.**
