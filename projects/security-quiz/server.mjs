import { createWorkspaceServer, listen } from '../../server.mjs';
listen(createWorkspaceServer({ defaultProject: 'security-quiz' }), 4174);
