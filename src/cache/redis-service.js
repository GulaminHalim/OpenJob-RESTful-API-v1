import { createClient } from 'redis';

class CacheService {
  constructor() {
    this._client = createClient({
      socket: {
        host: process.env.REDIS_SERVER,
      },
    });

    this._client.on('error', (error) => {
      console.error('Redis error:', error);
    });

    this._client.connect().catch((error) => {
      console.error('Redis connection error:', error);
    });
  }

  async set(key, value, expirationInSecond = 3600) {
    await this._client.set(key, value, {
      EX: expirationInSecond,
    });
  }

  async get(key) {
    return this._client.get(key);
  }

  async delete(key) {
    return this._client.del(key);
  }
}

export default CacheService;
