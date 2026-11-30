import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL, requestParams } from './config.js';

// Smoke Test â€” minimal load, sanity check
// Purpose: Verify the API works at all before running bigger tests
export const options = {
    vus: 1,           // 1 virtual user
    duration: '10s',  // for 10 seconds
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
        http_req_failed: ['rate<0.01'],   // less than 1% failures
    },
};

export default function () {
    const response = http.get(`${BASE_URL}/users/2`, requestParams);

    check(response, {
        'status is 200': (r) => r.status === 200,
        'response has correct user id': (r) =>
            JSON.parse(r.body).data.id === 2,
        'response time < 500ms': (r) => r.timings.duration < 500,
    });

    sleep(1);
}
