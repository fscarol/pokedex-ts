export class Cache {
    #cache = new Map<string, CacheEntry<unknown>>();
    #interval:number;
    #reapIntervalId: NodeJS.Timeout | undefined;

    constructor(interval:number) {
        this.#interval = interval;
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, this.#interval);
    }

    add<T>(key: string, val: T) {
        const entry: CacheEntry<T> ={
            createdAt: Date.now(),
            val: val
        }

        this.#cache.set(key, entry);
    }

    get<T>(key: string): T | undefined {
        const entry = this.#cache.get(key);
        return entry ? entry.val as T : undefined;
    }

    #reap() {
        const entryAge = Date.now() - this.#interval;
        for (const [key, entry] of this.#cache) {
            if (entry.createdAt < entryAge) {
                this.#cache.delete(key);
            }
        }
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}

type CacheEntry<T> = {
    createdAt: number;
    val: T
}
