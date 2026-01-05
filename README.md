# Holocron Vault

Star Wars databank UI built with Next.js. It proxies the Star Wars Databank API
and renders character, organization, location, species, droid, creature, and
vehicle entries with pagination.

![screenshot](./public/img.png)

## Clone & run

```bash
git clone https://github.com/adam-ctrlc/starwars-fullstack.git
cd starwars-fullstack
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## App routes

- `/` landing
- `/people` characters
- `/organizations`
- `/locations`
- `/vehicles`
- `/species`
- `/droids`
- `/creatures`

## API proxy routes

All proxy routes support `page` and `limit` (default `page=1`, `limit=20`).

- `/api/v1/people`
- `/api/v1/organizations`
- `/api/v1/locations`
- `/api/v1/vehicles`
- `/api/v1/species`
- `/api/v1/droids`
- `/api/v1/creatures`

Backend API Base URL:

`https://starwars-databank-server.vercel.app/api/v1`

## Notes

- Pagination UI is shared across lists.
- Skeleton loaders show while routes stream.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
