import { DisposableStack } from '@yukiakai/disposable-stack';

type ScopedStack = Omit<DisposableStack, 'dispose'>;
interface ScopedPromiseExecutorContext {
    signal: AbortSignal;
    stack: ScopedStack;
}
interface ScopedPromiseOptions {
    timeout?: number;
    signal?: AbortSignal;
}
interface NormalizedScopedPromiseOptions {
    timeout: number | null;
    signal: AbortSignal | null;
}
type ScopedPromiseExecutor<T> = (resolve: ScopedPromiseResolve<T>, reject: ScopedPromiseReject, ctx: ScopedPromiseExecutorContext) => void | Promise<void>;
type ScopedPromiseResolve<T> = (value: T | PromiseLike<T>) => void;
type ScopedPromiseReject = (reason: unknown) => void;

declare class _ScopedPromise<T> implements PromiseLike<T> {
    private _inner?;
    constructor(executor: ScopedPromiseExecutor<T>, options: NormalizedScopedPromiseOptions);
    private get inner();
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null): Promise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null): Promise<T | TResult>;
    finally(onfinally?: (() => void) | null): Promise<T>;
}

declare class ScopedPromise<T> extends _ScopedPromise<T> {
    constructor(executor: ScopedPromiseExecutor<T>, opts?: ScopedPromiseOptions);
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

export { AbortedError, AlreadyAbortedError, AlreadySettledError, ScopedPromise, type ScopedPromiseExecutor, type ScopedPromiseExecutorContext, type ScopedPromiseOptions, type ScopedPromiseReject, type ScopedPromiseResolve, type ScopedStack, TimeoutError, _ScopedPromise };
