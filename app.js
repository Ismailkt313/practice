class Node{
    constructor(value) {
        this.value = value
        this.next - null
    }
}
class LinkedList{
    constructor() {
        this.head= null
    }
    addAtEnd(val) {
        let node = new Node(val)
        if (!this.head) {
            this.head = node
            return
        }
        let current = this.head
        while (current.next) {
            current = current.next
        }
        current = node
    }
    
}