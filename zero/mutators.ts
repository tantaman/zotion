import {CustomMutatorDefs, Transaction} from '@rocicorp/zero';
import {Schema} from './schema.gen';
import {DocId, UserId, WorkspaceId} from './schema';

export function createMutators() {
  return {
    doc: {
      create: async (
        tx: Transaction<Schema>,
        doc: {
          id: DocId;
          ownerId: UserId;
          workspaceId: WorkspaceId;
          title: string;
          emoji?: string;
        },
      ) => {
        await tx.mutate.document.insert({
          id: doc.id,
          ownerId: doc.ownerId,
          workspaceId: doc.workspaceId,
          title: doc.title,
          created: Date.now(),
          modified: Date.now(),
          emoji: doc.emoji,
          visibility: 'private',
        });
        await tx.mutate.documentBody.insert({
          documentId: doc.id,
          content: '',
        });
      },
      createBody: async (
        tx: Transaction<Schema>,
        docBody: {
          documentId: DocId;
          content?: string;
        },
      ) => {
        await tx.mutate.documentBody.insert({
          documentId: docBody.documentId,
          content: docBody.content ?? '',
        });
      },
      update: async (
        tx: Transaction<Schema>,
        doc: {
          id: DocId;
          title?: string;
          emoji?: string;
          visibility?: 'private' | 'public' | 'members';
        },
      ) => {
        await tx.mutate.document.update({
          ...doc,
          modified: Date.now(),
        });
      },
      // TODO: this will change to surgical updates in the future
      // CUT: it would be ideal to be able to collect a bunch of mutations and apply them in a single
      // transaction on the backend. But we do not have control over transaction
      // boundaries in the current zero-pg sdk.
      updateBody: async (
        tx: Transaction<Schema>,
        docBody: {
          documentId: DocId;
          content: string;
        },
      ) => {
        await tx.mutate.documentBody.update(docBody);
      },
    },
  } as const satisfies CustomMutatorDefs;
}

export type Mutators = ReturnType<typeof createMutators>;
