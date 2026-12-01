import { Cache } from './pokecache.js';
import { describe, expect, test } from 'vitest';

describe('Cache', () => {
    test('add value', () => {
        const testcache = new Cache(60000);
        try {
            testcache.add('name', 'some place');
            expect(testcache.get('name')).toBe('some place');
        } finally {
            testcache.stopReapLoop();
        }
    });

    test('add empty value', () => {
        const testcache = new Cache(60000);
        try {
            testcache.add('name', '');
            expect(testcache.get('name')).toBe('');
        } finally {
            testcache.stopReapLoop();
        }
    })

    test('replacing a value', () => {
        const testcache = new Cache(60000);
        try {
            testcache.add('name', 'some name');
            testcache.add('name', 'another name');
            expect(testcache.get('name')).toBe('another name');
        } finally {
            testcache.stopReapLoop();
        }
    });

    test('missing key -> undefined', () => {
        const testcache = new Cache(60000);
        try {
            expect(testcache.get('name')).toBeUndefined();
        } finally {
            testcache.stopReapLoop();
        }
    });

    test('different keys', () => {
        const testcache = new Cache(60000);
        try {
            testcache.add('name1', 'some name');
            testcache.add('name2', 'another name');
            expect(testcache.get('name1')).toBe('some name');
            expect(testcache.get('name2')).toBe('another name');
        } finally {
            testcache.stopReapLoop();
        }
    });

    test('reaping old entries, keeping new ones', async () => {
        const testcache = new Cache(20);
        try {
            testcache.add('new item', 'this is new item');
            expect(testcache.get('new item')).toBe('this is new item');
            await expect.poll(() => testcache.get('new item')).toBeUndefined();
        } finally {
            testcache.stopReapLoop();
        }
    })
});
