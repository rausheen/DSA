class Node {
    constructor(data){
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedlist {
    constructor(){
        this.head = null;
        this.tail = null;
    }

    InsertAtEnd(data){
        const newNode = new Node(data);

        if (!this.head){
            this.head = newNode;
            this.tail = newNode;
            return;
        }

        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
    }

    InsertAtStart(data){
        const newNode = new Node(data);

        if (!this.head){
            this.head = newNode;
            this.tail = newNode;
            return;
        }

        newNode.next = this.head;
        this.head.prev = newNode;
        this.head = newNode;
    }

    display(){
        let temp = this.head;
        while(temp){
            console.log(temp.data);
            temp = temp.next;
        }
    }
}

// object create karo
let li = new DoublyLinkedlist();

li.InsertAtStart(10);
li.InsertAtStart(20);
li.InsertAtStart(30);
li.InsertAtStart("A");
li.InsertAtStart("B");
li.InsertAtStart("C");
li.InsertAtStart("Spiderman");
li.InsertAtStart("ben10");

li.display();
