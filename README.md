# SetOps Simulator
Simulator HTMX views for SetOps

## Stack
App is hand-crafted with HTMX, Alpine.js and Tailwind CSS.

### Installation
Install the dependencies locally using yarn:
```
yarn install
```

### Run
Interestingly, only the CSS needs building.
Building and watching for dev:

```
yarn dev
```

### Build & Release
Build to ./dist by running:

```
yarn build
```

For the release of a compressed package, add the release flag:

```
yarn build --release
```