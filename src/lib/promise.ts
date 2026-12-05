type PromiseResolve<T> = (value: T | PromiseLike<T>) => void;
type PromiseReject = (reason?: any) => void;

export class Deferred<T = any> extends Promise<T> {
    #resolve: PromiseResolve<T>;
    #reject: PromiseReject;

    constructor(executor: ConstructorParameters<typeof Promise<T>>[0] = () => { }) {
        let resolver: PromiseResolve<T>, rejector: PromiseReject;
        super((resolve, reject) => {
            resolver = resolve;
            rejector = reject;
            return executor(resolve, reject);
        })

        this.#resolve = resolver!;
        this.#reject = rejector!;
    }

    resolve(value: T | PromiseLike<T>) {
        this.#resolve(value);
    }

    reject(reason?: any) {
        this.#reject(reason);
    }

    split(): [Promise<T>, PromiseResolve<T>, PromiseReject] {
        return [this, this.resolve, this.reject]
    }
}
