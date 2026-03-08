class Queue {
    constructor() {
        this.stack1 = [];
        this.stack2 = [];
    }

    // enqueue -> add element to queue
    enqueue(el) {
        this.stack1.push(el);
    }

    // dequeue -> remove element from queue
    dequeue() {
        if (this.stack1.length === 0) {
            console.log("Queue is empty");
            return;
        }

        // move all elements except last into stack2
        while (this.stack1.length > 1) {
            this.stack2.push(this.stack1.pop());
        }

        // last element is the front of queue
        let front = this.stack1.pop();

        // move back elements into stack1
        while (this.stack2.length > 0) {
            this.stack1.push(this.stack2.pop());
        }

        return front;
    }

    print() {
        console.log(this.stack1);
    }
}

// Example usage
let q = new Queue();
q.enqueue(1);
q.enqueue(2);
q.enqueue(3);
q.print();      // [1,2,3]
console.log(q.dequeue()); // 1
q.print();      // [2,3]