import { API_URL } from '@/config';

const middlewareFetchAPI = (async (path, options = {}) => {
  // console.log(`Fetch API - ${options.method || 'GET'} ${baseURL}${path}`);
  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        ...(options.headers || {}),
        'Content-Type': 'application/json',
      },
    });

    // if (!res.ok) {
    //   throw new Error(`Fetch error: ${res.status}`);
    // }
    const data = await res.json();
    return ({
      status: data.code,
      // res.status,
      data,
    });
    // return data;
  } catch (error) {
    console.error(error);
  }
});

export { middlewareFetchAPI };
