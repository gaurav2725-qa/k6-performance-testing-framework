# k6 Performance Testing Framework

k6 scenarios for API smoke, load, spike, and stress testing.

## Requirements

- k6
- An API key accepted by the configured test API

## Run locally

Set `API_KEY` in the current shell, then run a scenario:

```powershell
$env:API_KEY = "<your API key>"
k6 run scripts/smoke-test.js
```

Other scenarios are available as `scripts/load-test.js`, `scripts/spike-test.js`,
and `scripts/stress-test.js`. Review their virtual-user and duration settings
before targeting any service.

The GitHub Actions smoke workflow expects the repository secret
`PERFORMANCE_API_KEY`; heavier scenarios are manually selected.