import {useCallback, useSyncExternalStore} from 'react';
import {zeroAtom} from './zero-setup';
import {ZeroProvider} from '@rocicorp/zero/react';
import App from './App';
import {id, UserId, WorkspaceId} from '../zero/schema';

const workspaceId: WorkspaceId = id('1');
export function LoggedIn({userId}: {userId: UserId}) {
  return (
    <ZeroProvider mutators={createMutators()}>
      <App workspaceId={workspaceId} userId={userId} />
    </ZeroProvider>
  );
}
