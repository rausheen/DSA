class Queue{
    constructor(){
        this.items=[];
    }
    enqueue(element){
        this.items.push(element);
    }
    dequeue(){
        if(this.isEmpty()) return "Queue is empty";
        return this.items.shift();
    }
    isEmpty(){
        return this.items.length===0;
    }
    front(){
        return this.items[0];
    }
    size(){
        return this.items.length;
    }
    printQueue(){
        console.log(this.items.join())
    }
}

const queue= new Queue();
queue.enqueue(10);  
queue.enqueue(20);
queue.enqueue(30);
queue.printQueue();
queue.dequeue();
queue.printQueue();