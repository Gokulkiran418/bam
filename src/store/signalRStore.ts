import { create } from 'zustand';
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { getCookie } from '@/actions/Cookies';
import { UserSession } from '@/models/UserSession';
import { Contact, PhoneNumber, Message } from '@/models';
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
    // Use environment variable for API URL
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const hubUrl = `${apiUrl}/hubs/telnix`;

    const newConnection = new HubConnectionBuilder()
      .withUrl(hubUrl, { accessTokenFactory: () => token })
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
