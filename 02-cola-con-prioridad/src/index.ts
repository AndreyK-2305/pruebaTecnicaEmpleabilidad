import { CustomerQueue } from "./customerQueue.js";

const q = new CustomerQueue();
q.enqueue("Ana", 3); // regular
q.enqueue("Luis", 1); // VIP
q.enqueue("Marta", 2); // preferencial
q.enqueue("Pedro", 1); // VIP

console.log(q.dequeue()); // Luis
console.log(q.dequeue()); // Pedro
console.log(q.dequeue()); // Marta
console.log(q.dequeue()); // Ana
console.log(q.dequeue()); // null

