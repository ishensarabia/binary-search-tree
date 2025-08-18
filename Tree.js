import Node from './Node.js';

class Tree {
  constructor(array) {
    this.array = array;
    this.root = null;
  }

  buildTree(array) {
    if (!array.length) return null;

    const mid = Math.floor(array.length / 2);
    const node = new Node(array[mid]);

    node.left = this.buildTree(array.slice(0, mid));
    node.right = this.buildTree(array.slice(mid + 1));

    this.root = node;
    return this.root;
  }

  insert(value) {
    const newNode = new Node(value);
    if (this.root === null) {
      this.root = newNode;
      return;
    }
    this._insertNode(this.root, newNode);
  }

  _insertNode(node, newNode) {
    if (newNode.value < node.value) {
      if (node.left === null) {
        node.left = newNode;
      } else {
        this._insertNode(node.left, newNode);
      }
    } else if (newNode.value > node.value) {
      if (node.right === null) {
        node.right = newNode;
      } else {
        this._insertNode(node.right, newNode);
      }
    }
  }

  delteItem(value) {
    this.root = this._deleteNode(this.root, value);
  }

  find(value) {
    return this._findNode(this.root, value);
  }

  levelOrderForEach(callback) {
    if (this.root === null) return;
    if (!callback) {
      throw new Error("Callback is required");
    }
    if (typeof callback !== "function") {
      throw new Error("Callback must be a function");
    }
    const queue = [this.root];
    while (queue.length) {
      const node = queue.shift();
      callback(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  inOrderForEach(callback) {
    if (this.root === null) return;
    if (!callback) {
      throw new Error("Callback is required");
    }
    if (typeof callback !== "function") {
      throw new Error("Callback must be a function");
    }
    this._inOrderTraversal(this.root, callback);
  }

  preOrderForEach(callback) {
    if (this.root === null) return;
    if (!callback) {
      throw new Error("Callback is required");
    }
    if (typeof callback !== "function") {
      throw new Error("Callback must be a function");
    }
    this._preOrderTraversal(this.root, callback);
  }

  postOrderForEach(callback) {
    if (this.root === null) return;
    if (!callback) {
      throw new Error("Callback is required");
    }
    if (typeof callback !== "function") {
      throw new Error("Callback must be a function");
    }
    this._postOrderTraversal(this.root, callback);
  }

  height(value) {
    if (this.root === null) return null;
    const node = this._findNode(this.root, value);
    if (node === null) return null;
    return this._height(node);
  }

  depth(value) {
    if (this.root === null) return null;
    const node = this._findNode(this.root, value);
    if (node === null) return null;
    let depth = 0;
    let current = this.root;
    while (current !== null) {
      if (value < current.data) {
        current = current.left;
      } else if (value > current.data) {
        current = current.right;
      } else {
        return depth;
      }
      depth++;
    }
    return null; // Value not found
  }

  isBalanced() {
    return this._isBalancedNode(this.root);
  }

  rebalance() {
    if (this.root === null) return;
    const sortedArray = this._inOrderTraversalToArray(this.root);
    this.root = this.buildTree(sortedArray);
  }

  _insertNode(node, newNode) {
    if (newNode.data < node.data) {
      if (node.left === null) {
        node.left = newNode;
      } else {
        this._insertNode(node.left, newNode);
      }
    } else if (newNode.data > node.data) {
      if (node.right === null) {
        node.right = newNode;
      } else {
        this._insertNode(node.right, newNode);
      }
    }
    // If equal, we don't insert (BST property: no duplicates)
  }

  _isBalancedNode(node) {
    if (node === null) return true;

    // Get height difference of left and right subtrees
    const leftHeight = this._height(node.left);
    const rightHeight = this._height(node.right);
    const heightDiff = Math.abs(leftHeight - rightHeight);

    // A tree is balanced if:
    // 1. The height difference between left and right subtrees is at most 1
    // 2. Both left and right subtrees are balanced
    if (heightDiff > 1) return false;
    return this._isBalancedNode(node.left) && this._isBalancedNode(node.right);
  }

  _height(node) {
    if (node === null) return -1;
    const leftHeight = this._height(node.left);
    const rightHeight = this._height(node.right);
    return Math.max(leftHeight, rightHeight) + 1;
  }

  _inOrderTraversal(node, callback) {
    if (node === null) return;
    this._inOrderTraversal(node.left, callback);
    callback(node);
    this._inOrderTraversal(node.right, callback);
  }

  _preOrderTraversal(node, callback) {
    if (node === null) return;
    callback(node);
    this._preOrderTraversal(node.left, callback);
    this._preOrderTraversal(node.right, callback);
  }

  _postOrderTraversal(node, callback) {
    if (node === null) return;
    this._postOrderTraversal(node.left, callback);
    this._postOrderTraversal(node.right, callback);
    callback(node);
  }

  _deleteNode(node, value) {
    if (node === null) return null;

    if (value < node.data) {
      node.left = this._deleteNode(node.left, value);
    } else if (value > node.data) {
      node.right = this._deleteNode(node.right, value);
    } else {
      // Node with one child or no child
      if (node.left === null) return node.right;
      if (node.right === null) return node.left;

      // Node with two children: get the inorder successor
      const minLargerNode = this._findMin(node.right);
      node.data = minLargerNode.data;
      node.right = this._deleteNode(node.right, minLargerNode.data);
    }
    return node;
  }

  _findMin(node) {
    let current = node;
    while (current.left !== null) {
      current = current.left;
    }
    return current;
  }

  _inOrderTraversalToArray(node) {
    const result = [];
    const traverse = (node) => {
      if (node === null) return;
      traverse(node.left);
      result.push(node.data);
      traverse(node.right);
    };
    traverse(node);
    return result;
  }
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};

export default Tree;
export { prettyPrint };
