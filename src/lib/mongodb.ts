import { MongoClient, type Db } from "mongodb";

declare global {
  // Preserve MongoClient promise across Next.js hot reloads in development
  // eslint-disable-next-line no-var
  var _interactupMongoClientPromise: Promise<MongoClient> | undefined;
}

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI;
  return Boolean(uri && uri.trim().length > 0);
}

export async function getMongoDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    return null;
  }

  const dbName = process.env.MONGODB_DB?.trim() || "interactup_nexus";

  if (!globalThis._interactupMongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 6000,
    });
    globalThis._interactupMongoClientPromise = client.connect().catch((err) => {
      // Reset cached promise on failure so subsequent requests can retry
      globalThis._interactupMongoClientPromise = undefined;
      throw err;
    });
  }

  const connectedClient = await globalThis._interactupMongoClientPromise;
  return connectedClient.db(dbName);
}
