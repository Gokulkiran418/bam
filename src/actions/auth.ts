'use client';
import Envioroment from "@/tools/Envioroment";
export const SignInEmailPassword = async (credentials : { username: string; password: string}) => {
    const response = await fetch(`${process.env.URL_API}/Auth/Login`,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
    })
    if(response.ok){
        const user = await response.json();
        return user;
    }
    const message = await response.text();
    throw new Error(message);
};
export const Logout = async () => {    
    //console.log(`/api/Auth/Logout`)
    
    
};