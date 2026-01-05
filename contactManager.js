// ============================
// Contact Class
// ============================
class Contact {
  constructor(name, phone) {
    this.name = name;
    this.phone = phone;
  }

  toString() {
    return `${this.name} - ${this.phone}`;
  }
}

// ============================
// Doubly Linked List Node
// ============================
class Node {
  constructor(contact) {
    this.contact = contact;
    this.prev = null;
    this.next = null;
  }
}

// ============================
// Doubly Linked List
// ============================
class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  add(contact) {
    const node = new Node(contact);

    if (!this.head) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      node.prev = this.tail;
      this.tail = node;
    }
  }

  displayForward() {
    if (!this.head) {
      console.log("No contacts available.");
      return;
    }

    let current = this.head;
    while (current) {
      console.log(current.contact.toString());
      current = current.next;
    }
  }

  displayBackward() {
    if (!this.tail) {
      console.log("No contacts available.");
      return;
    }

    let current = this.tail;
    while (current) {
      console.log(current.contact.toString());
      current = current.prev;
    }
  }
}

// ============================
// Naive Substring Search
// ============================
function containsSubstring(text, pattern) {
  text = text.toLowerCase();
  pattern = pattern.toLowerCase();

  for (let i = 0; i <= text.length - pattern.length; i++) {
    let match = true;
    for (let j = 0; j < pattern.length; j++) {
      if (text[i + j] !== pattern[j]) {
        match = false;
        break;
      }
    }
    if (match) return true;
  }
  return false;
}

// ============================
// Contact Manager
// ============================
class ContactManager {
  constructor() {
    this.list = new DoublyLinkedList();
    this.table = new Map(); // Hash table
  }

  addContact(name, phone) {
    if (this.table.has(name)) {
      console.log("Contact already exists.");
      return;
    }

    const contact = new Contact(name, phone);
    this.list.add(contact);
    this.table.set(name, contact);
    console.log("Contact added.");
  }

  searchByKeyword(keyword) {
    let found = false;
    let current = this.list.head;

    while (current) {
      if (containsSubstring(current.contact.name, keyword)) {
        console.log(`Match found: ${current.contact.toString()}`);
        found = true;
      }
      current = current.next;
    }

    if (!found) {
      console.log("No matching contacts found.");
    }
  }

  searchByName(name) {
    const contact = this.table.get(name);
    if (contact) {
      console.log(`Contact found: ${contact.toString()}`);
    } else {
      console.log("Contact not found.");
    }
  }

  viewForward() {
    console.log("\nContacts (Forward):");
    this.list.displayForward();
  }

  viewBackward() {
    console.log("\nContacts (Backward):");
    this.list.displayBackward();
  }
}

// ============================
// Console Menu (Node.js)
// ============================
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const manager = new ContactManager();

function showMenu() {
  console.log(`
1. Add Contact
2. Search by Keyword
3. Search by Exact Name
4. View All (Forward)
5. View All (Backward)
6. Exit
`);
}

function ask() {
  showMenu();
  rl.question("Enter option: ", (choice) => {
    switch (choice) {
      case "1":
        rl.question("Name: ", (name) => {
          rl.question("Phone: ", (phone) => {
            manager.addContact(name.trim(), phone.trim());
            ask();
          });
        });
        break;

      case "2":
        rl.question("Search keyword: ", (keyword) => {
          manager.searchByKeyword(keyword.trim());
          ask();
        });
        break;

      case "3":
        rl.question("Enter exact name: ", (name) => {
          manager.searchByName(name.trim());
          ask();
        });
        break;

      case "4":
        manager.viewForward();
        ask();
        break;

      case "5":
        manager.viewBackward();
        ask();
        break;

      case "6":
        console.log("Goodbye!");
        rl.close();
        break;

      default:
        console.log("Invalid option.");
        ask();
    }
  });
}

ask();
