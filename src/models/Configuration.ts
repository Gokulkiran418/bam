export interface Configuration {
  id: string;
  name: string;
  value: string;
  creationBy: string;
  creationOn: Date;
  updatedBy?: string | null;
  updatedOn?: Date | null;
}
