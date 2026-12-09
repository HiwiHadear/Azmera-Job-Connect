# Work Wonder Marketplace

develop me job portal including

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/526fb3d0-2c54-40a5-82ac-cffdaa37039f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deployment

The logo files live in `public/brand`, so they are included in every build and need no extra step on other hosts.

### Vercel deployment

A plain `dist` upload does not deploy this app's server functions. Connect the
source repository, use Node.js 22 and the normal build command, and leave
Output Directory unset so Nitro selects the Vercel target. Supply the app's
browser and server environment variables and allow the Vercel address in
authentication redirects. See the
[external hosting guide](https://docs.lovable.dev/tips-tricks/external-deployment-hosting#deploy-a-tanstack-start-app).
