'use server';
import { cookies } from 'next/headers';

export const getCookie = async (name: string) => {
    const cookieStore = await cookies()
    return cookieStore.get(name)?.value;
}
export const setCookie = async (name: string, value: string, maxAge: number = 43200) => {
    const cookieStore = await cookies()
    cookieStore.set(name, value, { maxAge });
}
export const deleteCookie = async (name: string) => {
    const cookieStore = await cookies()
    cookieStore.delete(name);
}