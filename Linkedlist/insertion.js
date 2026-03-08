class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {   // ✅ Use consistent naming
    constructor() {
        this.head = null;
    }

    insertAtEnd(value) {
        const newNode = new Node(value);
        console.log(newNode);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let temp = this.head;
        while (temp.next !== null) {
            temp = temp.next;
        }
        temp.next = newNode;
    }

    printList() {
        let temp = this.head;
        let liststr = "";
        while (temp !== null) {
            liststr += temp.value + "->";
            temp = temp.next;   // ✅ You forgot to move forward
        }
        liststr += "null";
        console.log(liststr);
    }
}

// ✅ Create one instance
const li = new LinkedList();

li.insertAtEnd(10);
li.insertAtEnd(20);
li.insertAtEnd(30);
li.insertAtEnd("A");
li.insertAtEnd("B");
li.insertAtEnd("C");
li.insertAtEnd("Spiderman");
li.insertAtEnd("ben10");
li.insertAtEnd("SuperMan");
li.insertAtEnd("Rausheen");

li.printList();