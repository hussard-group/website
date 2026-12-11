import { describe, expect, it } from 'bun:test';
import {
    SCROLL_AT_TOP_PX,
    SCROLL_DELTA_THRESHOLD,
    SCROLL_TOP_THRESHOLD,
} from '@hussard-group/design/platform';
import { nextScrollState } from '../src/lib/nav';

describe('navbar scroll state', () => {
    it('stays at top through the near-top epsilon', () => {
        expect(nextScrollState(0, 0, false)).toEqual({ atTop: true, hidden: false });
        expect(nextScrollState(SCROLL_AT_TOP_PX, 0, false)).toEqual({
            atTop: true,
            hidden: false,
        });
        expect(nextScrollState(SCROLL_AT_TOP_PX + 1, 0, false)).toEqual({
            atTop: false,
            hidden: false,
        });
    });

    it('hides on downward travel past the threshold and reveals on upward', () => {
        const down = SCROLL_TOP_THRESHOLD + SCROLL_DELTA_THRESHOLD + 1;
        const up = SCROLL_TOP_THRESHOLD + SCROLL_DELTA_THRESHOLD * 2;

        expect(nextScrollState(down, SCROLL_TOP_THRESHOLD, false)).toEqual({
            atTop: false,
            hidden: true,
        });
        expect(nextScrollState(up, up + SCROLL_DELTA_THRESHOLD + 1, true)).toEqual({
            atTop: false,
            hidden: false,
        });
    });

    it('never hides inside the top threshold', () => {
        expect(nextScrollState(SCROLL_TOP_THRESHOLD, 0, true)).toEqual({
            atTop: false,
            hidden: false,
        });
    });

    it('ignores travel within the delta hysteresis', () => {
        const y = SCROLL_TOP_THRESHOLD + SCROLL_DELTA_THRESHOLD + 1;

        expect(nextScrollState(y, y - SCROLL_DELTA_THRESHOLD, false)).toEqual({
            atTop: false,
            hidden: false,
        });
        expect(nextScrollState(y, y - SCROLL_DELTA_THRESHOLD, true)).toEqual({
            atTop: false,
            hidden: true,
        });
    });
});
