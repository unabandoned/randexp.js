declare namespace RandExp {
    /** A set of integer ranges, such as the character codes `.` may produce. */
    interface DRange {
        readonly length: number;
        add(low: number, high?: number): this;
        add(range: DRange): this;
        subtract(low: number, high?: number): this;
        subtract(range: DRange): this;
        intersect(low: number, high?: number): this;
        intersect(range: DRange): this;
        clone(): DRange;
        index(index: number): number;
        numbers(): number[];
    }
}

declare class RandExp {
    static RandExp: typeof RandExp;
    static default: typeof RandExp;
    static randexp(pattern: string | RegExp, flags?: string): string;
    static sugar(): void;
    constructor(pattern: string | RegExp, flags?: string);
    gen(): string;
    defaultRange: RandExp.DRange;
    randInt: (from: number, to: number) => number;
    max: number;
}

export = RandExp;
