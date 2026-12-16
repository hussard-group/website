import { createResolver } from '@hussard-group/shared-ts/media';

import images from '../generated/images.json' with { type: 'json' };
import objects from '../generated/media.json' with { type: 'json' };
import videos from '../generated/videos.json' with { type: 'json' };

/* JSON boundary: the synchronizer owns the shape, validated at sync time by
   buildManifests; this binding only asserts the contract. */
const entries = images as unknown as Record<
    string,
    { w: number; h: number; widths: number[]; lqip?: string; alpha?: boolean; glow?: string }
>;

export const { assetUrl, responsiveImage, imageUrl, imageSet, videoSources, glowOf } =
    createResolver({
        cdn: 'https://assets.hussard.group',
        objects: objects as Record<string, string>,
        images: entries,
        videos: videos as never,
    });

/** Width ladder of a logical image path, for callers that must snap width
    themselves (Open Graph dimension metadata). */
export function widthsOf(src: string): number[] | null {
    return entries[src]?.widths ?? null;
}
