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

## Portable branding export

Lovable serves the branding pointers at `/__l5e/assets-v1/...`; other hosts
need the actual files at those paths. In the Lovable environment, run:

```sh
bun run build:portable
```

This includes both original Azmera logo images in generated static output,
without changing the shared logo component or CDN pointers. Downloads stay
in ignored build output. The command fails if downloads fail or no supported
output exists. It requires the scoped `lovable-assets` CLI provided by Lovable,
so it is not a build command to run directly on Vercel.

### Vercel deployment

A plain `dist` upload does not deploy this app's server functions. Connect the
source repository, use Node.js 22 and the normal build command, and leave
Output Directory unset so Nitro selects the Vercel target. Supply the app's
browser and server environment variables and allow the Vercel address in
authentication redirects. See the
[external hosting guide](https://docs.lovable.dev/tips-tricks/external-deployment-hosting#deploy-a-tanstack-start-app).

Transfer the branding files from the portable export into your deployment's
static output, preserving their `__l5e/assets-v1/...` paths. For a Vercel-targeted
prebuilt output, the packaging script also supports `.vercel/output/static`.
The normal external build alone cannot download Lovable's scoped asset files.
