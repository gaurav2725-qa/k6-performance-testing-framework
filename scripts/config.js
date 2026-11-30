export const BASE_URL = (__ENV.BASE_URL
    || 'http://127.0.0.1:4174/api').replace(/\/+$/, '');

const headers = {};
if (__ENV.API_KEY) {
    headers['x-api-key'] = __ENV.API_KEY;
}

export const requestParams = { headers };
