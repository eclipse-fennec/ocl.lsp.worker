import { EmptyFileSystem } from 'langium';
import { startLanguageServer } from 'langium/lsp';
import {
  BrowserMessageReader,
  BrowserMessageWriter,
  createConnection,
} from 'vscode-languageserver/browser.js';
import { createOclLspServices } from '@emfts/ocl.langium';
import {
  XMIResource,
  URI,
  BasicResourceSet,
  registerEcorePackage,
  type EPackage,
} from '@emfts/core';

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

// Ensure Ecore metamodel is available for XMI deserialization
registerEcorePackage();

// Track registered packages to avoid duplicates
const registeredPackageURIs = new Set<string>();

/**
 * Deserialize an EPackage from XMI string.
 */
function deserializeEPackage(xmi: string): EPackage | null {
  try {
    const uri = URI.createURI(`worker-${Date.now()}.ecore`);
    const resource = new XMIResource(uri);
    const resourceSet = new BasicResourceSet();
    resourceSet.getResources().push(resource);
    resource.setResourceSet(resourceSet);
    resource.loadFromString(xmi);
    const contents = resource.getContents();
    if (contents.size() > 0) {
      return contents.get(0) as EPackage;
    }
  } catch (e) {
    console.error('[ocl-lsp-worker] Failed to deserialize EPackage:', e);
  }
  return null;
}

// Handle custom messages from the main thread
self.addEventListener('message', (event: MessageEvent<WorkerMessage>) => {
  const msg = event.data;
  if (!msg || !msg.type) return;

  switch (msg.type) {
    case 'registerPackage': {
      if (msg.data && typeof msg.data === 'string') {
        const ePackage = deserializeEPackage(msg.data);
        if (ePackage) {
          const nsURI = ePackage.getNsURI?.() ?? '';
          if (nsURI && registeredPackageURIs.has(nsURI)) break;
          if (nsURI) registeredPackageURIs.add(nsURI);
          ocl.emfBridge.registerPackage(ePackage);
          console.log('[ocl-lsp-worker] Registered:', ePackage.getName?.(), nsURI);
        }
      }
      break;
    }
  }
});

startLanguageServer(shared);
