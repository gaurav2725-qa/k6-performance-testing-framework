import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL, requestParams } from './config.js';

// Load Test â€” simulates normal expected traffic
// Purpose: Verify the API handles realistic concurrent usage
export const options = {
    stages: [
        { duration: '30s', target: 20 },  // ramp up to 20 users
        { duration: '1m',  target: 20 },  // stay at 20 users
        { duration: '30s', target: 0 },   // ramp down to 0
    ],
    thresholds: {
        http_req_duration: ['p(95)<800'],
        http_req_failed: ['rate<0.02'],
    },
};

export default function () {
    // Simulate a realistic user flow: list users, then view one
    const listResponse = http.get(`${BASE_URL}/users?page=1`, requestParams);
    check(listResponse, {
        'list status is 200': (r) => r.status === 200,
        'list has users': (r) =>
            JSON.parse(r.body).data.length > 0,
    });

    sleep(1);

    const detailResponse = http.get(`${BASE_URL}/users/2`, requestParams);
    check(detailResponse, {
        'detail status is 200': (r) => r.status === 200,
        'detail response < 800ms': (r) => r.timings.duration < 800,
    });

    sleep(2);
}
