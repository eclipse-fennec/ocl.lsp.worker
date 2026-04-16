import { EmptyFileSystem } from 'langium';
import { startLanguageServer } from 'langium/lsp';
import {
  BrowserMessageReader,
  BrowserMessageWriter,
  createConnection,
} from 'vscode-languageserver/browser.js';
import { createOclLspServices } from '@emfts/ocl.langium';

declare const self: DedicatedWorkerGlobalScope;

export interface WorkerMessage {
  type: 'registerPackage' | 'setContext' | 'init';
  data?: unknown;
}

const messageReader = new BrowserMessageReader(self);
const messageWriter = new BrowserMessageWriter(self);

const connection = createConnection(messageReader, messageWriter);

const { shared, ocl } = createOclLspServices({
  connection,
  ...EmptyFileSystem,
});

// Handle custom messages from the main thread
self.addEventListener('message', (event: MessageEvent<WorkerMessage>) => {
  const msg = event.data;
  if (!msg || !msg.type) return;

  switch (msg.type) {
    case 'registerPackage': {
      if (msg.data) {
        ocl.emfBridge.registerPackage(msg.data as Parameters<typeof ocl.emfBridge.registerPackage>[0]);
      }
      break;
    }
  }
});

startLanguageServer(shared);
