import { describe, expect, it } from "vitest";
import { CustomerQueue } from "../src/customerQueue.js";

describe("CustomerQueue", () => {
  it("atiende por prioridad y por orden de llegada si hay empate", () => {
    const q = new CustomerQueue();
    q.enqueue("reg-1", 3);
    q.enqueue("vip-1", 1);
    q.enqueue("pref-1", 2);
    q.enqueue("vip-2", 1);
    q.enqueue("pref-2", 2);
    q.enqueue("reg-2", 3);

    expect(q.dequeue()).toBe("vip-1");
    expect(q.dequeue()).toBe("vip-2");
    expect(q.dequeue()).toBe("pref-1");
    expect(q.dequeue()).toBe("pref-2");
    expect(q.dequeue()).toBe("reg-1");
    expect(q.dequeue()).toBe("reg-2");
  });

  it("retorna null cuando la cola está vacía (caso borde)", () => {
    const q = new CustomerQueue();
    expect(q.dequeue()).toBeNull();
  });

  it("mantiene FIFO dentro de la misma prioridad (caso borde)", () => {
    const q = new CustomerQueue();
    q.enqueue("vip-a", 1);
    q.enqueue("vip-b", 1);
    q.enqueue("vip-c", 1);

    expect(q.dequeue()).toBe("vip-a");
    expect(q.dequeue()).toBe("vip-b");
    expect(q.dequeue()).toBe("vip-c");
    expect(q.dequeue()).toBeNull();
  });
});

