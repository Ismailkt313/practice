// linked list

// class Node{
//     constructor(value) {
//         this.value = value
//         this.next - null
//     }
// }
// class LinkedList{
//     constructor() {
//         this.head= null
//     }
//     addAtEnd(val) {
//         let node = new Node(val)
//         if (!this.head) {
//             this.head = node
//             return
//         }
//         let current = this.head
//         while (current.next) {
//             current = current.next
//         }
//         current.next = node
//     }
//     remove(val) {
//         let current = this.head
//         if (this.head.value == val) {
//             this.head = this.head.next
//             return
//         }
//         while (current.next.value == val &&  current) {
//             current = current.next
//         }
//         current.next = current.next.next
//     }
//     reverse() {
//         let current = this.head
//         let prev = null
//         while (current) {
//             let next = current.next
//             current.next = prev
//             prev = current
//             current = next
//         }
//         this.head = prev
//     }
//     print() {
//         let current = this.head
//         let ans = ''
//         while (current) {
//             ans += `${current.value} -> `
//             current = current.next
//         }
//         ans += ' null'
//         console.log(ans)
//     }
// }
// let list = new LinkedList()
// list.addAtEnd(50)
// list.addAtEnd(70)
// list.addAtEnd(10)
// list.addAtEnd(40)
// list.addAtEnd(90)
// list.addAtEnd(30)
// list.remove(10)
// list.remove(30)
// list.print()
// list.reverse()
// list.print()


//sorting

// buble sort
// function Sort(arr){
//     for(let i = 0 ; i < arr.length ; i++){
//         let swapped = false
//         for(let j = 0 ; j < arr.length ; j++){
//             if(arr[j]>arr[j+1]){
//                 [arr[j+1],arr[j]]=[arr[j],arr[j+1]]
//                 swapped=true
//             }
//         }
//         if(!swapped) break
//     }
//     return arr
// }

// selection sort

// function Sort(arr){
//     for(let i = 0 ; i < arr.length ; i++){
//         let min = i
//         for(let j = i+1 ; j < arr.length ; j++){
//             if(arr[min]  > arr[j]){
//                 min = j
//             }
//         }
//         if(i != min){
//             [arr[i],arr[min]]=[arr[min],arr[i]]
//         }
//     }
//     return arr
// }

// insertion sort

// function Sort(arr){
//     for(let i = 1 ; i < arr.length ; i++){
//         let val = arr[i]
//         let j = i - 1
//             while(j >=0 && arr[j] > val){
//             arr[j+1]=arr[j]
//             j--
//         }
//         arr[j+1]=val
//     }
//     return arr
// }
// console.log(Sort([67,4,54,5,34,32,54,6,78,56,23]))





// quick sort

// function Sort(arr){
//     if(arr.length < 1) return arr
//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []
//     for(let i = 0 ; i < arr.length-1 ; i++){
//         let val = arr[i]
//         if(val > pivot){
//             right.push(val)
//         }else{
//             left.push(val)
//         }
//     }
//     return [...Sort(left),pivot,...Sort(right)]
// }



// merge Sort

// function Sort(arr){
//     if(arr.length <= 1 ) return arr
//     let mid = Math.floor(arr.length/2)
//     let left = Sort(arr.slice(0,mid))
//     let right = Sort(arr.slice(mid))
//     return merge(left,right)
// }

// function merge(left,right){
//     let result = []
//     let i = 0
//     let j = 0
//     while(i < left.length && j < right.length){
//         if(left[i] > right[j]){
//             result.push(right[j])
//             j++
//         }else{
//             result.push(left[i])
//             i++
//         }
//     }
//     while(i < left.length){
//         result.push(left[i])
//         i++
//     }
//     while(j < right.length){
//         result.push(right[j])
//         j++
//     }
//     return [...result]
// }




// console.log(Sort([67,4,54,5,34,32,54,6,78,56,23]))

// bst

// class Node {
//     constructor(data) {
//         this.data = data;
//         this.left = null;
//         this.right = null;
//     }
// }
// class BST {
//     constructor() {
//         this.root = null;
//     }

//     insertIterative(data) {
//         const newNode = new Node(data);

//         if (this.root === null) {
//             this.root = newNode;
//             return;
//         }

//         let current = this.root;

//         while (true) {

//             if (data < current.data) {
//                 if (current.left === null) {
//                     current.left = newNode;
//                     return;
//                 }
//                 current = current.left;
//             }

//             else {
//                 if (current.right === null) {
//                     current.right = newNode;
//                     return;
//                 }
//                 current = current.right;
//             }

//         }
//     }

// }
// const bst = new BST();

// bst.insert(50);
// bst.insert(30);
// bst.insert(70);
// bst.insert(20);
// bst.insert(40);
// bst.insert(60);
// bst.insert(80);

// console.log(bst.root);
