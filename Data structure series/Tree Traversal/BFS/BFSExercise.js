// BFS exercise: complete every TODO method. See ../README.md.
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

    // Return values level by level, left to right, without changing the tree.
    // Assume the tree is non-empty.
    breadthFirstSearch() {
        // TODO: implement breadthFirstSearch.
        throw new Error("TODO: implement breadthFirstSearch");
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

console.log(tree.breadthFirstSearch()); // [15, 10, 20, 1, 12, 50, 5]
*/
