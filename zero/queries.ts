import {syncedQuery} from '@rocicorp/zero';
import {builder, DocId, UserId, WorkspaceId} from './schema';
import * as z from 'zod';

export const allDocTitles = syncedQuery(
  'allDocTitles',
  z.tuple([z.string()]),
  (workspaceId: string) =>
    builder.document.where('workspaceId', workspaceId as WorkspaceId),
);

export const doc = syncedQuery('doc', z.tuple([z.string()]), (docId: string) =>
  builder.document
    .where('id', docId as DocId)
    .related('body')
    .one(),
);

export const user = syncedQuery(
  'user',
  z.tuple([z.string()]),
  (userId: string) => builder.user.where('id', userId as UserId).one(),
);

export const workspace = syncedQuery(
  'workspace',
  z.tuple([z.string()]),
  (workspaceId: string) =>
    builder.workspace.where('id', workspaceId as WorkspaceId).one(),
);

export const docBody = syncedQuery(
  'docBody',
  z.tuple([z.string()]),
  (docId: string) =>
    builder.documentBody.where('documentId', docId as DocId).one(),
);
