class stack {
    constructor() {
        this.queue1 =[]
        this.queue2 = []
    }

    push(el){
        this.queue1.push(el);
    }
    pop(){
        if(this.queue1.length < 0){
            console.log("stack is empty");

            return;
        }
        while (this.queue1.length > 1) {
            this.queue2.push(this.queue1.pop());


        }return this.queue1.shift();

    }
     print(){
            console.log(this.queue1);
        }
}

let s= new stack();
s.push(1);

s.push(2);
s.print();
s.pop();
s.print();