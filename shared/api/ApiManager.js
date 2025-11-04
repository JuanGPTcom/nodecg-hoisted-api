/**
 * Centralized API Manager for NodeCG
 * Provides a unified API layer that can be shared across all bundles
 */

class ApiManager {
    constructor(nodecg) {
        this.nodecg = nodecg;
        this.services = new Map();
        this.eventBus = new Map();
        this.sharedReplicants = new Map();
        
        this.nodecg.log.info('[ApiManager] Initialized');
    }

    registerService(serviceName, serviceInstance) {
        if (this.services.has(serviceName)) {
            this.nodecg.log.warn(`[ApiManager] Service '${serviceName}' already registered, overwriting`);
        }
        
        this.services.set(serviceName, serviceInstance);
        this.nodecg.log.info(`[ApiManager] Registered service: ${serviceName}`);
        this.emit('service:registered', { serviceName, service: serviceInstance });
    }

    getService(serviceName) {
        return this.services.get(serviceName) || null;
    }

    getSharedReplicant(name, namespace = 'shared', opts = {}) {
        const key = `${namespace}:${name}`;
        
        if (!this.sharedReplicants.has(key)) {
            const replicant = this.nodecg.Replicant(name, namespace, opts);
            this.sharedReplicants.set(key, replicant);
            this.nodecg.log.info(`[ApiManager] Created shared replicant: ${key}`);
        }
        
        return this.sharedReplicants.get(key);
    }

    on(event, callback) {
        if (!this.eventBus.has(event)) {
            this.eventBus.set(event, []);
        }
        this.eventBus.get(event).push(callback);
    }

    emit(event, data) {
        const listeners = this.eventBus.get(event) || [];
        listeners.forEach(callback => {
            try {
                callback(data);
            } catch (error) {
                this.nodecg.log.error(`[ApiManager] Error in event listener for '${event}':`, error);
            }
        });
    }

    createEndpoint(method, path, handler, options = {}) {
        const router = this.nodecg.Router();
        const fullPath = path.startsWith('/') ? path : `/${path}`;
        
        router[method.toLowerCase()](fullPath, async (req, res) => {
            try {
                const result = await handler(req, res, this);
                if (!res.headersSent && result !== undefined) {
                    res.json({ success: true, data: result });
                }
            } catch (error) {
                this.nodecg.log.error(`[ApiManager] Error in ${method} ${fullPath}:`, error);
                if (!res.headersSent) {
                    res.status(options.errorStatus || 500).json({
                        success: false,
                        error: error.message
                    });
                }
            }
        });
        
        this.nodecg.mount('/api/shared', router);
        this.nodecg.log.info(`[ApiManager] Registered endpoint: ${method} /api/shared${fullPath}`);
    }

    broadcast(messageName, data) {
        this.nodecg.sendMessage(messageName, data);
        this.nodecg.log.info(`[ApiManager] Broadcast message: ${messageName}`);
    }

    listenFor(messageName, callback) {
        this.nodecg.listenFor(messageName, callback);
    }

    getRegisteredServices() {
        return Array.from(this.services.keys());
    }

    registerAction(actionName, handler) {
        this.listenFor(actionName, async (data, ack) => {
            try {
                const result = await handler(data, this);
                if (ack && !ack.handled) {
                    ack(null, result);
                }
            } catch (error) {
                this.nodecg.log.error(`[ApiManager] Error in action '${actionName}':`, error);
                if (ack && !ack.handled) {
                    ack(error.message);
                }
            }
        });
        this.nodecg.log.info(`[ApiManager] Registered action: ${actionName}`);
    }

    executeAction(actionName, data) {
        return new Promise((resolve, reject) => {
            this.nodecg.sendMessage(actionName, data, (error, result) => {
                if (error) {
                    reject(new Error(error));
                } else {
                    resolve(result);
                }
            });
        });
    }
}

module.exports = ApiManager;
