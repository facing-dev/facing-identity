
export type IdentityTarget = string | number | symbol | object
export type IdentityGenerator = (target: IdentityTarget) => string
export class IdentityManager {
    private automaticCount = 0
    private weakMap: WeakMap<object | symbol, string> = new Map
    private map: Map<string | number | symbol, string> = new Map
    private identityGenerator: IdentityGenerator
    constructor(identityGenerator?: IdentityGenerator) {
        this.identityGenerator = identityGenerator ??
            ((target) => `${this.automaticCount++}`)
    }
    obtainIdentity(target: IdentityTarget): string {
        if (typeof target === 'string' || typeof target === 'number' || (typeof target === 'symbol' && Symbol.keyFor(target) !== undefined)) {
            let id = this.map.get(target)
            if (id === undefined) {
                id = this.identityGenerator(target)
                this.map.set(target, id)
            }
            return id
        }
        else if ((typeof target === 'object' && target !== null) || typeof target === 'function' || (typeof target === 'symbol' && Symbol.keyFor(target) === undefined)) {
            let id = this.weakMap.get(target)
            if (id === undefined) {
                id = this.identityGenerator(target)
                this.weakMap.set(target, id)
            }
            return id
        } else {
            throw ''
        }
    }
    chain(targets: ReadonlyArray<IdentityTarget>): string {
        return targets.map(t => this.obtainIdentity(t)).join('_')
    }
}
