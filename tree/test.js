class Node {
  constructor(value) {
    this.value = value;
    this.right = null;
    this.left = null;
  }
}

class BinarySearchTree {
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
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  search(value) {
    let current = this.root;

    while (current) {
      if (current.value === value) return true;

      if (value < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return false;
  }

  findMin() {
    if (!this.root) return null;

    let current = this.root;
    while (current.left) {
      current = current.left;
    }
    return current.value;
  }

  findMax() {
    if (!this.root) return null;
    let current = this.root;
    while (current.right) {
      current = current.right;
    }
    return current.value;
  }

  height(node = this.root) {
    if (!node) return -1;

    return 1 + Math.max(this.height(node.left), this.height(node.right));
  }

  bfs() {
    if (!this.root) return;

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift(); // növbənin əvvəlindən çıxar
      console.log(node.value); // node-u işlət (çıxış ver)

      if (node.left) {
        queue.push(node.left); // sol child növbəyə əlavə olunur
      }

      if (node.right) {
        queue.push(node.right); // sağ child növbəyə əlavə olunur
      }
    }
  }

  isValidBST(node = this.root, min = -Infinity, max = Infinity) {
    if (!node) return true;

    if (node.value <= min || node.value >= max) return false;

    return (
      this.isValidBST(node.left, min, node.value) &&
      this.isValidBST(node.right, node.value, max)
    );
  }
}
