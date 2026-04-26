type Priority = 1 | 2 | 3;

class ArrayQueue<T> {
  private items: T[] = [];
  private head = 0;

  enqueue(value: T): void {
    this.items.push(value);
  }

  dequeue(): T | undefined {
    if (this.head >= this.items.length) return undefined;
    const value = this.items[this.head];
    this.head += 1;

    // Compact occasionally to avoid unbounded growth
    if (this.head > 64 && this.head * 2 > this.items.length) {
      this.items = this.items.slice(this.head);
      this.head = 0;
    }

    return value;
  }

  get length(): number {
    return this.items.length - this.head;
  }
}

export class CustomerQueue {
  private readonly vip = new ArrayQueue<string>(); // priority 1
  private readonly preferential = new ArrayQueue<string>(); // priority 2
  private readonly regular = new ArrayQueue<string>(); // priority 3

  enqueue(name: string, priority: Priority): void {
    if (priority === 1) this.vip.enqueue(name);
    else if (priority === 2) this.preferential.enqueue(name);
    else this.regular.enqueue(name);
  }

  dequeue(): string | null {
    return (
      this.vip.dequeue() ??
      this.preferential.dequeue() ??
      this.regular.dequeue() ??
      null
    );
  }

  size(): number {
    return this.vip.length + this.preferential.length + this.regular.length;
  }
}

