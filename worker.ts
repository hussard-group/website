import { type EdgeEnv, handleEdge } from '@sinstry-research/shared-ts/seo';

export default {
    fetch(request: Request, env: EdgeEnv): Promise<Response> {
        return handleEdge(request, env);
    },
};
