export interface Paginate<T>{
    register: T[];
    total: number;
    start: number;
    end: number;
    pages: number;
    page: number
}