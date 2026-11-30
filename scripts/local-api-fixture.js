const http = require('node:http');
const { URL } = require('node:url');

const users = [
  { id: 1, email: 'george.bluth@reqres.in' },
  { id: 2, email: 'janet.weaver@reqres.in' },
];

function createServer() {
  return http.createServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    let body;
    let status = 200;

    if (request.method === 'GET' && url.pathname === '/api/users/2') {
      body = { data: users[1] };
    } else if (request.method === 'GET' && url.pathname === '/api/users') {
      body = { page: 1, total: 12, data: users };
    } else {
      status = 404;
      body = {};
    }

    response.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
    });
    response.end(JSON.stringify(body));
  });
}

module.exports = { createServer };
