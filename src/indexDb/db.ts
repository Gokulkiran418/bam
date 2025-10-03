// db.ts
import { PhoneNumber } from '@/models';
import Dexie, { type EntityTable } from 'dexie';



const db = new Dexie('TelnixDataBase') as Dexie & {
    phoneNumbers: EntityTable<PhoneNumber,'id'>;
};

// Schema declaration:
db.version(1).stores({
    phoneNumbers: '++id, company_id, phone, dial, name, massive, whatsapp, origen, active, updatedOn, updatedBy,  creationOn, creationBy'  
});

export { db };