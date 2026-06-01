# @emfts/ocl.lsp.worker

Web Worker LSP server for OCL-Langium (Monaco browser integration).

Speaks the [Language Server Protocol](https://microsoft.github.io/language-server-protocol/) over a Web Worker, serving the OMG [OCL](https://www.omg.org/spec/OCL/) language provided by [`@emfts/ocl.langium`](https://github.com/eclipse-fennec/ocl.langium).

## Features

- Runs the OCL Language Server inside a Web Worker
- Browser-compatible LSP via `BrowserMessageReader` / `BrowserMessageWriter`
- EMF package registration from the main thread
- Designed for Monaco Editor integration

## Installation

```bash
npm install @emfts/ocl.lsp.worker
```

## Usage

```typescript
const worker = new Worker(
  new URL('@emfts/ocl.lsp.worker', import.meta.url),
  { type: 'module' }
);

// Register an EMF package
worker.postMessage({ type: 'registerPackage', data: myEPackage });
```

## Development

### Prerequisites

- Node.js 20 or 22
- npm

### Build

```bash
npm install
npm run build
```

### Watch Mode

```bash
npm run watch
```

## Deployment & Artifacts

| | |
|---|---|
| Registry | [npmjs.com](https://www.npmjs.com/package/@emfts/ocl.lsp.worker) |
| Package | [`@emfts/ocl.lsp.worker`](https://www.npmjs.com/package/@emfts/ocl.lsp.worker) (public) |
| Build output | `dist/` (ESM, `tsc`) — only `dist` is published (see `files` in `package.json`) |
| Source | <https://github.com/eclipse-fennec/ocl.lsp.worker> (default branch `main`) |
| Project | [Eclipse Fennec](https://projects.eclipse.org/projects/modeling.fennec) |

Releases are published to the npm registry under the `@emfts` scope.

## License

[EPL-2.0](https://www.eclipse.org/legal/epl-2.0/) — see [`LICENSE`](./LICENSE).
