# @emfts/ocl.lsp.worker

Web Worker LSP server for OCL-Langium (Monaco browser integration).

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

## License

[EPL-2.0](https://www.eclipse.org/legal/epl-2.0/)
