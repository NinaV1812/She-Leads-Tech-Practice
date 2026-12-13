// DFS exercise: complete every TODO method. See ../README.md.
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    // Insert a finite number; return this tree, or undefined for a duplicate.
    insert(value) {
        // TODO: implement insert.
        throw new Error("TODO: implement insert");
    }

    // Return the matching Node, false for an empty tree, or undefined if missing.
    find(value) {
        // TODO: implement find.
        throw new Error("TODO: implement find");
    }

    // Return true when the value exists, otherwise false.
    contains(value) {
        // TODO: implement contains.
        throw new Error("TODO: implement contains");
    }

    // Return values in node, left, right order without changing the tree.
    // Assume the tree is non-empty.
    DFSPreOrder() {
        // TODO: implement DFSPreOrder.
        throw new Error("TODO: implement DFSPreOrder");
    }

    // Return values in left, right, node order without changing the tree.
    // Assume the tree is non-empty.
    DFSPostOrder() {
        // TODO: implement DFSPostOrder.
        throw new Error("TODO: implement DFSPostOrder");
    }

    // Return values in left, node, right order without changing the tree.
    // Assume the tree is non-empty.
    DFSInOrder() {
        // TODO: implement DFSInOrder.
        throw new Error("TODO: implement DFSInOrder");
    }
}

// After implementing the TODO methods, uncomment this example.
/*
const tree = new BinarySearchTree();
tree.insert(15);
tree.insert(20);
tree.insert(10);
tree.insert(12);
tree.insert(1);
tree.insert(5);
tree.insert(50);

console.log(tree.DFSPreOrder()); // [15, 10, 1, 5, 12, 20, 50]
console.log(tree.DFSPostOrder()); // [5, 1, 12, 10, 50, 20, 15]
console.log(tree.DFSInOrder()); // [1, 5, 10, 12, 15, 20, 50]
*/
