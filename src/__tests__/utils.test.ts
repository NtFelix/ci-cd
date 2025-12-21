import {
    formatCurrency,
    formatDate,
    capitalize,
    truncate,
    slugify,
    isEmpty,
    clamp,
} from '@/lib/utils';

describe('Utils', () => {
    // =========================================================================
    // formatCurrency Tests
    // =========================================================================
    describe('formatCurrency', () => {
        it('formats positive numbers correctly', () => {
            const result = formatCurrency(1234.56);
            expect(result).toContain('1.234,56');
            expect(result).toContain('€');
        });

        it('formats zero correctly', () => {
            const result = formatCurrency(0);
            expect(result).toContain('0,00');
            expect(result).toContain('€');
        });

        it('formats negative numbers correctly', () => {
            const result = formatCurrency(-500);
            expect(result).toContain('500,00');
            expect(result).toContain('€');
        });

        it('handles large numbers', () => {
            const result = formatCurrency(1000000);
            expect(result).toContain('1.000.000,00');
            expect(result).toContain('€');
        });
    });

    // =========================================================================
    // formatDate Tests
    // =========================================================================
    describe('formatDate', () => {
        it('formats Date objects correctly', () => {
            const date = new Date('2024-12-21');
            expect(formatDate(date)).toBe('21. Dezember 2024');
        });

        it('formats date strings correctly', () => {
            expect(formatDate('2024-01-15')).toBe('15. Januar 2024');
        });
    });

    // =========================================================================
    // capitalize Tests
    // =========================================================================
    describe('capitalize', () => {
        it('capitalizes the first letter', () => {
            expect(capitalize('hello')).toBe('Hello');
        });

        it('handles already capitalized strings', () => {
            expect(capitalize('Hello')).toBe('Hello');
        });

        it('handles empty strings', () => {
            expect(capitalize('')).toBe('');
        });

        it('handles single characters', () => {
            expect(capitalize('a')).toBe('A');
        });

        it('preserves the rest of the string', () => {
            expect(capitalize('hELLO wORLD')).toBe('HELLO wORLD');
        });
    });

    // =========================================================================
    // truncate Tests
    // =========================================================================
    describe('truncate', () => {
        it('truncates long strings with ellipsis', () => {
            expect(truncate('Hello World', 8)).toBe('Hello...');
        });

        it('returns original string if shorter than max length', () => {
            expect(truncate('Hello', 10)).toBe('Hello');
        });

        it('returns original string if equal to max length', () => {
            expect(truncate('Hello', 5)).toBe('Hello');
        });

        it('handles empty strings', () => {
            expect(truncate('', 5)).toBe('');
        });
    });

    // =========================================================================
    // slugify Tests
    // =========================================================================
    describe('slugify', () => {
        it('converts spaces to hyphens', () => {
            expect(slugify('Hello World')).toBe('hello-world');
        });

        it('removes special characters', () => {
            expect(slugify('Hello! World?')).toBe('hello-world');
        });

        it('converts to lowercase', () => {
            expect(slugify('HELLO WORLD')).toBe('hello-world');
        });

        it('handles multiple spaces and hyphens', () => {
            expect(slugify('Hello   World---Test')).toBe('hello-world-test');
        });

        it('trims leading and trailing hyphens', () => {
            expect(slugify(' - Hello World - ')).toBe('hello-world');
        });
    });

    // =========================================================================
    // isEmpty Tests
    // =========================================================================
    describe('isEmpty', () => {
        it('returns true for null', () => {
            expect(isEmpty(null)).toBe(true);
        });

        it('returns true for undefined', () => {
            expect(isEmpty(undefined)).toBe(true);
        });

        it('returns true for empty string', () => {
            expect(isEmpty('')).toBe(true);
        });

        it('returns true for whitespace-only string', () => {
            expect(isEmpty('   ')).toBe(true);
        });

        it('returns true for empty array', () => {
            expect(isEmpty([])).toBe(true);
        });

        it('returns true for empty object', () => {
            expect(isEmpty({})).toBe(true);
        });

        it('returns false for non-empty string', () => {
            expect(isEmpty('hello')).toBe(false);
        });

        it('returns false for non-empty array', () => {
            expect(isEmpty([1, 2, 3])).toBe(false);
        });

        it('returns false for non-empty object', () => {
            expect(isEmpty({ key: 'value' })).toBe(false);
        });

        it('returns false for numbers', () => {
            expect(isEmpty(0)).toBe(false);
            expect(isEmpty(42)).toBe(false);
        });
    });

    // =========================================================================
    // clamp Tests
    // =========================================================================
    describe('clamp', () => {
        it('returns the value if within range', () => {
            expect(clamp(5, 0, 10)).toBe(5);
        });

        it('returns min if value is below range', () => {
            expect(clamp(-5, 0, 10)).toBe(0);
        });

        it('returns max if value is above range', () => {
            expect(clamp(15, 0, 10)).toBe(10);
        });

        it('handles negative ranges', () => {
            expect(clamp(-5, -10, -1)).toBe(-5);
        });

        it('handles edge case where value equals min', () => {
            expect(clamp(0, 0, 10)).toBe(0);
        });

        it('handles edge case where value equals max', () => {
            expect(clamp(10, 0, 10)).toBe(10);
        });
    });
});
