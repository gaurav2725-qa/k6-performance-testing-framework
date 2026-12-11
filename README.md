# k6 Performance Testing Framework

k6 scenarios for API smoke, load, spike, and stress testing.

## Requirements

- Node.js 18+
- k6

## Run locally with deterministic fixtures

Node.js starts a local mock API for the duration of a selected scenario, so
no network access or API key is required:

```powershell
node scripts/run-local-tests.js smoke
node scripts/run-local-tests.js load
node scripts/run-local-tests.js spike
node scripts/run-local-tests.js stress
```

Review the configured virtual-user and duration stages before running the load,
spike, or stress scenarios.

To target a real API, set `BASE_URL` and, if required, `API_KEY`, then invoke
`k6 run scripts/<scenario>-test.js` directly. Use only a service you own or are
authorized to test.

The GitHub Actions smoke workflow and manually selected scenarios use the same
local fixture; no repository secret is required.