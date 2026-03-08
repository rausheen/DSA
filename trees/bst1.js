class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BST {
    constructor() {
        this.root = null;
    }

    insert(value) {
        const newNode = new Node(value);

        if (!this.root) {
            this.root = newNode;
            return;
        }

        let current = this.root;
        while (true) {
            if (value < current.value) {
                if (!current.left) {
                    current.left = newNode;
                    return;
                }
                current = current.left;
            }
            else {
                if (!current.right) {
                    current.right = newNode;
                    return;
                }
                current = current.right;
            }
        }
    }

    // ----------- DELETE FUNCTIONS ADD KIYE --------------

    delete(value) {
        this.root = this.deleteNode(this.root, value);
    }

    deleteNode(root, value) {
        if (!root) return root;

        if (value < root.value) {
            root.left = this.deleteNode(root.left, value);
        }
        else if (value > root.value) {
            root.right = this.deleteNode(root.right, value);
        }
        else {

            // Case 1: Leaf node (no child)
            if (!root.left && !root.right) {
                return null;
            }

            // Case 2: One child
            if (!root.left) return root.right;
            if (!root.right) return root.left;

            // Case 3: Two children
            let minRight = this.findMin(root.right);
            root.value = minRight.value;
            root.right = this.deleteNode(root.right, minRight.value);
        }
        return root;
    }

    findMin(node) {
        while (node.left) {
            node = node.left;
        }
        return node;
    }

    // ----------- TRAVERSALS --------------

    preorderTraversal(node = this.root, result = []) {
        if (node) {
            result.push(node.value);
            this.preorderTraversal(node.left, result);
            this.preorderTraversal(node.right, result);
        }
        return result;
    }

    postorderTraversal(node = this.root, result = []) {
        if (node) {
            this.postorderTraversal(node.left, result);
            this.postorderTraversal(node.right, result);
            result.push(node.value);
        }
        return result;
    }

    inorderTraversal(node = this.root, result = []) {
        if (node) {
            this.inorderTraversal(node.left, result);
            result.push(node.value);
            this.inorderTraversal(node.right, result);
        }
        return result;
    }
}

// ------------------ TESTING --------------------

const bst = new BST();

bst.insert(10);
bst.insert(5);
bst.insert(15);
bst.insert(3);
bst.insert(7);
bst.insert(12);
bst.insert(18);

// 🔹 30 insert kiya
bst.insert(30);

// 🔹 3 delete kiya
bst.delete(3);

console.log("Preorder:", bst.preorderTraversal());
console.log("Postorder:", bst.postorderTraversal());
console.log("Inorder:", bst.inorderTraversal());
