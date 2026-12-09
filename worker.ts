import { type EdgeEnv, handleEdge } from '@hussard-group/shared-ts/seo';

export default {
    fetch(request: Request, env: EdgeEnv): Promise<Response> {
        return handleEdge(request, env);
    },
};
