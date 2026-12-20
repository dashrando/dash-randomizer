# [DASH Randomizer](https://www.dashrando.net)
DASH is a Super Metroid randomizer aimed at competitive play.

This is a monorepo which consists of all the DASH projects, which are located in the [`apps`](apps) and [`packages`](packages) folders.
* [`web`](apps/web): the website for [dashrando.net](https://www.dashrando.net)
* [`core`](packages/core): the logic for seeds for each mode.

## Local Development
### Dependencies
First install the dependencies for the monorepo. [Node.js](https://nodejs.org/) 26.x is required.
```sh
pnpm install
```

This monorepo is powered by [Turborepo](https://turbo.build/repo).

### Running Apps
To run all apps in parallel, you will need to run the `dev` command.
```sh
pnpm run dev
```

If you only want to run a single app, you will need to go to that folder and run the `dev` command there. For example, to run the website, you would do something similar to the following.
```sh
cd apps/web
pnpm run dev
```
