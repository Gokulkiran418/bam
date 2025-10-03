'use client';
import { getCookie } from '@/actions/Cookies';
interface FetchOptions {
  url: string;
  method?: "GET" | "POST";
  body?: string | FormData;
  contentType?: boolean;

}
const Fetch = async ({ url, method = "GET", body, contentType = true }: FetchOptions): Promise<Response> => {
  let header = {};
  if (contentType) {
    header = {'Content-Type': `application/json`};
  }
  const jwt = await getCookie('jwt');
  return fetch(`${url}`, {
    method: method,
    headers: {
      ...header,
      'Authorization': `Bearer ${jwt ?? ""}`
    },
    body: body
  });
}
export default Fetch;
