import { Node } from "./node.js";

export class HashMap {
  constructor(initialCapacity = 16, loadFactor = 0.75) {
    this.capacity = initialCapacity;
    this.loadFactor = loadFactor;
    this.size = 0;
    this.buckets = new Array(this.capacity);
  }

  hash(key) {
    let hashCode = 0;
    const prime = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = prime * hashCode + key.charCodeAt(i);
    }
    return hashCode % this.capacity;
  }

  safeIndex(index) {
    if (index < 0) index += this.capacity;
    if (index < 0 || index >= this.buckets.length)
      throw new Error("Trying to access index out of bounds");
    return index;
  }

  set(key, value) {
    const index = this.safeIndex(this.hash(key));
    if (!this.buckets[index]) {
      this.buckets[index] = new Node(key, value);
      this.size++;
      return;
    }
    let curr = this.buckets[index];
    while (true) {
      if (curr.key === key) {
        curr.value = value;
        return;
      }
      if (!curr.next) break;
      curr = curr.next;
    }
    curr.next = new Node(key, value);
    this.size++;
  }

  get(key) {
    const index = this.safeIndex(this.hash(key));
    let curr = this.buckets[index];
    while (curr) {
      if (curr.key === key) return curr.value;
      curr = curr.next;
    }
    return undefined;
  }

  has(key) {
    return this.get(key) !== undefined;
  }

  removes(key) {
    const index = this.safeIndex(this.hash(key));
    let curr = this.buckets[index];
    if (!curr) return false;
    if (curr.key === key) {
      this.buckets[index] = curr.next;
      this.size--;
      return true;
    }
    let prev = curr;
    curr = curr.next;
    while (curr) {
      if (curr.key === key) {
        prev.next = curr.next;
        this.size--;
        return true;
      }
      prev = curr;
      curr = curr.next;
    }
    return false;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  keys() {
    let result = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let curr = this.buckets[i];
      while (curr) {
        result.push(curr.key);
        curr = curr.next;
      }
    }
    return result;
  }

  values() {
    let result = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let curr = this.buckets[i];
      while (curr) {
        result.push(curr.value);
        curr = curr.next;
      }
    }
    return result;
  }

  entries() {
    let result = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let curr = this.buckets[i];
      while (curr) {
        result.push([curr.key, curr.value]);
        curr = curr.next;
      }
    }
    return result;
  }
}
