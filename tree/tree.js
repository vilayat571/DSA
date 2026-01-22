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

  inorder(node = this.root) {
    if (!node) return;

    this.inorder(node.left);
    console.log(node.value);
    this.inorder(node.right);
  }

  bfs() {
    // əgər tree boşdursa BFS etməyə ehtiyac yoxdur
    if (!this.root) return;

    // ilk öncə queue(növbə) create edirik, bu BFS-in əsas strukturudur
    const queue = [this.root];

    // Queue(növbə) boşalana qədər davam edir, yəni bütün node-lar gəzilənə qədər
    while (queue.length > 0) {
      // növbənin əvvəlindən node çıxarılır
      const node = queue.shift();
      // sonra node çapa verilir
      console.log(node.value);

      // ilk öncə sol childlar əlavə edilir
      if (node.left) {
        queue.push(node.left);
      }

      // sonra isə sağ childlar
      if (node.right) {
        queue.push(node.right);
      }
    }
  }

  // this.root default parametrdir
  height(node = this.root) {
    // base case
    if (!node) return -1;

    // height - in riyazi tərifi
    return 1 + Math.max(this.height(node.left), this.height(node.right));
  }

  
}

const bst = new BinarySearchTree();
bst.insert(10);
bst.insert(20);
bst.insert(32);

//console.log(bst.search(202));
bst.inorder();
