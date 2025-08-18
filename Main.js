import Tree from "./Tree.js";
import { prettyPrint } from "./Tree.js";

// Create a balanced BST from an array of random numbers
let randomNumbers = Array.from({ length: 15 }, () =>
  Math.floor(Math.random() * 100)
);

// Sort and remove duplicates
randomNumbers = [...new Set(randomNumbers)].sort((a, b) => a - b);

// Create tree with sorted array
let tree = new Tree(randomNumbers);
tree.root = tree.buildTree(randomNumbers);
console.log("BST created from:", randomNumbers);
prettyPrint(tree.root);
tree.isBalanced()
  ? console.log("The tree is balanced")
  : console.log("The tree is not balanced");
// Print tree traversal orders before unbalancing
console.log("\nLevel Order traversal:");
tree.levelOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPre-order traversal:");
tree.preOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nIn-order traversal:");
tree.inOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPost-order traversal:");
tree.postOrderForEach((node) => process.stdout.write(node.data + " "));

// Adding numbers to unbalance the tree
console.log("\n\nAdding numbers > 100 to unbalance the tree.");
[101, 102, 103, 104, 105].forEach((num) => {
    console.log(`Inserting ${num}`);
    tree.insert(num);
    prettyPrint(tree.root);
    console.log(`Is balanced after inserting ${num}:`, tree.isBalanced());
});

// Balancing the tree
console.log("\nRebalancing the tree...");
tree.rebalance();
prettyPrint(tree.root);
console.log("Is balanced after rebalancing:", tree.isBalanced());
