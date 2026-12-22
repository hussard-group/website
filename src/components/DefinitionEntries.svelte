<script lang="ts">
import {
    type ResponsiveCollectionProjection,
    uniform,
    WebsiteCollection,
} from '@hussard-group/design/web/WebsiteCollection';

export interface DefinitionEntry {
    readonly era: string;
    readonly title: string;
    readonly body: string;
}

interface Props {
    entries: readonly DefinitionEntry[];
    plan: ResponsiveCollectionProjection;
}

let { entries, plan }: Props = $props();

const items = $derived(uniform(entries.length));

const entry = $derived(new Map(items.map((item, index) => [item.id, entries.at(index)])));
</script>

<WebsiteCollection {plan} {items} as="ol" cellAs="li" class="definition-list list-none ps-0">
    {#snippet item(cell)}
        {const value = $derived(entry.get(cell.id))}
        {#if value}
            <article class="definition-entry">
                <span class="typo-overline">{value.era}</span>
                <h3 class="typo-h3">{value.title}</h3>
                <p class="typo-body">{value.body}</p>
            </article>
        {/if}
    {/snippet}
</WebsiteCollection>

<style>
.definition-entry {
    display: flex;
    flex-direction: column;
}

.definition-entry > * {
    margin: 0;
}

.definition-entry > .typo-overline {
    margin-block-end: var(--space-8);
}

.definition-entry h3 {
    margin-block-end: var(--website-card-associated-gap);
}

.definition-entry p {
    max-inline-size: var(--measure-line-narrow);
}
</style>
