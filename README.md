## Run locally

Use Node.js 24 with npm. Run these commands in the directory containing `package.json`. The same commands work on Windows, macOS and Linux.

```sh
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and keep the terminal running. The Express API is at [http://localhost:4000/jobs](http://localhost:4000/jobs). Press Ctrl+C to stop both processes.

No configuration is needed to try the app. It starts with 12 fictional job listings. In memory mode, new jobs last until the API restarts. Browser bookmarks use local storage and only appear when the corresponding job exists.

### Run the two processes separately

After installing dependencies, use one terminal per command in the same project directory.

| Command | What starts |
| --- | --- |
| `npm run dev:api` | Express with Node watch mode on port 4000 |
| `npm run dev:web` | Vite and React on port 5173 |

Vite forwards requests for `/jobs` to Express. The client uses relative URLs, so the same requests also work with a production build.
