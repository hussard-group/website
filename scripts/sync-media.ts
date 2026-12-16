import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import {
    buildManifests,
    fetchChannel,
    fetchIndex,
    fetchRevision,
    type ImageIndex,
    type VideoIndex,
} from '@hussard-group/shared-ts/media';

const CDN = 'https://assets.hussard.group';
const SITE = 'group';
const CHANNEL = 'production';
const GENERATED = new URL('../src/generated/', import.meta.url).pathname;

async function sync(): Promise<void> {
    const channel = await fetchChannel(CDN, SITE, CHANNEL);
    const revision = await fetchRevision(CDN, SITE, channel);
    const images = await fetchIndex<ImageIndex>(CDN, revision, 'indexes/images.json');
    const videos = await fetchIndex<VideoIndex>(CDN, revision, 'indexes/videos.json');
    const manifests = buildManifests(revision, images, videos, {});

    for (const [name, value] of [
        ['media.json', manifests.media],
        ['images.json', manifests.images],
        ['videos.json', manifests.videos],
    ] as const) {
        const file = `${GENERATED}${name}`;
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, JSON.stringify(value));
    }

    console.log(
        `sync-media: ${channel.revision.slice(7, 15)} ${Object.keys(manifests.media).length} objects, ${Object.keys(manifests.images).length} images, ${Object.keys(manifests.videos).length} videos`,
    );
}

await sync();
