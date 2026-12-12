# k6 Performance Testing Framework

k6 scenarios for API smoke, load, spike, and stress testing.

## Description and workflow

**Description:** A k6 API performance-testing project with smoke, load, spike, and stress scenarios backed by
a deterministic local mock API.

**Workflow:**
1. Choose a scenario and review its virtual-user and duration stages before running it.
2. The Node.js runner starts the local mock API and invokes the selected k6 scenario.
3. The scenario sends requests to the local fixture and reports its checks and measurements;
   real targets require explicit authorization.

**Run and validate:** Example: `node scripts/run-local-tests.js smoke`. The runner requires Node.js and k6 but no
   API key or external network.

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