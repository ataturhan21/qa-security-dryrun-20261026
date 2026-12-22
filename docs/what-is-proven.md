# What is proven

Each claim this project makes, with its proof. "Start check" is `npm run check`, whose output is on the [demo page](index.md). `npm test` runs `test/basic.test.js`.

| Claim | Proof | State |
| --- | --- | --- |
| The app starts without installing anything | Start check on a fresh clone; `package.json` lists no dependency | proven |
| `/` shows a greeting form and `/health` answers `{"ok":true}` | Start check | proven |
| The catalog has 25 items | `test/basic.test.js`: "catalog has 25 items" | proven |
| The app listens only on your own computer | Code: `server.js` binds to `127.0.0.1` | proven |

## Not proven yet

| Claim | What is missing | State |
| --- | --- | --- |
| Every route does what the README's table says | Nothing: the fixture breaks parts of that table on purpose, and finding them is the exercise | not proven |
| The app is safe to put on the internet | It is not meant for that | not proven |
