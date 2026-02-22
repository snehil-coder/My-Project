// Mock Database for Testing (In-Memory)
// This simulates Firestore behavior
// Use this while you enable Firestore in your Firebase project

const collections = {};

let autoIdCounter = 0;
const generateAutoId = () => {
  autoIdCounter++;
  return `auto_${Date.now()}_${autoIdCounter}`;
};

class MockCollection {
  constructor(name) {
    this.name = name;
    if (!collections[name]) {
      collections[name] = {};
    }
  }

  doc(identifier) {
    // Auto-generate ID if none provided (matches Firestore behavior)
    const docId = identifier || generateAutoId();
    return new MockDocRef(this.name, docId);
  }

  async get() {
    const data = collections[this.name] || {};
    const docs = Object.entries(data).map(([id, data]) => ({
      id,
      data: () => data,
      exists: true,
    }));
    return { docs, empty: docs.length === 0 };
  }
}

class MockDocRef {
  constructor(collectionName, docId) {
    this.collectionName = collectionName;
    this.id = docId;
    this.path = `${collectionName}/${docId}`;
  }

  async set(data) {
    if (!collections[this.collectionName]) {
      collections[this.collectionName] = {};
    }
    collections[this.collectionName][this.id] = data;
    return { writeTime: new Date() };
  }

  async get() {
    const data = collections[this.collectionName]?.[this.id];
    return {
      id: this.id,
      exists: !!data,
      data: () => data,
    };
  }

  async update(data) {
    if (!collections[this.collectionName]?.[this.id]) {
      throw new Error(`Document not found: ${this.path}`);
    }
    collections[this.collectionName][this.id] = {
      ...collections[this.collectionName][this.id],
      ...data,
    };
  }

  async delete() {
    delete collections[this.collectionName][this.id];
  }
}

class MockFirestore {
  collection(name) {
    return new MockCollection(name);
  }

  async listCollections() {
    return Object.keys(collections).map((name) => ({ id: name }));
  }

  async getAll(...refs) {
    return refs.map((ref) => ({
      id: ref.id,
      exists: !!collections[ref.collectionName]?.[ref.id],
      data: () => collections[ref.collectionName]?.[ref.id],
    }));
  }
}

// Helper to reset mock DB state (useful for testing)
export const resetMockDb = () => {
  for (const key of Object.keys(collections)) {
    delete collections[key];
  }
  autoIdCounter = 0;
};

export const mockDb = new MockFirestore();
export default mockDb;
