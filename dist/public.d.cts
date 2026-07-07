import { DisposableStack } from '@yukiakai/disposable-stack';

type ScopedStack = Omit<DisposableStack, 'dispose'>;
interface ScopedContext {
    signal: AbortSignal;
    stack: ScopedStack;
}
interface ScopedOptions {
    timeout?: number;
    signal?: AbortSignal;
}

declare class ScopedPromise<T> implements PromiseLike<T> {
    private _inner?;
    constructor(executor: (resolve: (value: T | PromiseLike<T>) => void, reject: (reason: unknown) => void, ctx: ScopedContext) => void, opts?: ScopedOptions);
    private get inner();
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null): Promise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null): Promise<T | TResult>;
    finally(onfinally?: (() => void) | null): Promise<T>;
}

declare class TimeoutError extends Error {
    constructor();
}
declare class AbortedError extends Error {
    readonly cause: unknown;
    constructor(cause: unknown);
}
declare class AlreadyAbortedError extends Error {
    readonly cause: unknown;
    constructor(cause: unknown);
}
declare class AlreadySettledError extends Error {
    constructor();
}

export { AbortedError, AlreadyAbortedError, AlreadySettledError, type ScopedContext, type ScopedOptions, ScopedPromise, type ScopedStack, TimeoutError };
