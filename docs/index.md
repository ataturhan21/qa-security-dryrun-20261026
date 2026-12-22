# QA Bug Hunt Fixture: recorded run

A small Node.js app with mistakes left in on purpose, used to practice finding bugs. This is the real output of 1 command, `npm run check`. It starts the app, loads 2 pages and stops.

```text
GET /        200
GET /health  200  {"ok":true}
OK: the app started and answered
```

The app itself is not hosted, because its mistakes are deliberate. Run it only on your own computer.

## Run it yourself

```bash
git clone https://github.com/ataturhan21/qa-security-dryrun-20261026.git
cd qa-security-dryrun-20261026
npm run check
```

It needs [Node.js](https://nodejs.org/) 20 or newer and nothing else. `npm start` keeps the app open at http://127.0.0.1:3456.

[What is proven, and what is not](what-is-proven.md) · [Source code](https://github.com/ataturhan21/qa-security-dryrun-20261026)
