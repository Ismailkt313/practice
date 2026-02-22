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
//     search(val) {
//         let current = this.root
//         while (current ) {
//             if (current.data == val) {
//                 return true
//             }
//             if (current.data > val) {
//                 current = current.left
//             } else if (current.data < val) {
//                 current = current.right
//             }
//         }
//         return false
//     }
//     insert(value, current = this.root) {
//         let node = new Node(value)
//         if (!this.root) {
//             this.root = node
//             return
//         }
//         if (current.data > value) {
//             if (!current.left) {
//                 current.left = node
//             } else {
//                 this.insert(value, current.left)
//             }
//         } else {
//             if (!current.right) {
//                 current.right = node
//             } else {
//                 this.insert(value, current.right)
//             }
//         }
//     }
//     inorder(current = this.root) {
//         if (!current) return
//         this.inorder(current.left)
//         this.inorder(current.right)
//         console.log(current.data)
//     }
//     bfs() {
//         let queue = [this.root]
//         while (queue.length) {
//             let node = queue.shift()
//             console.log(node.data)
//             if (node.left) {
//                 queue.push(node.left)
//             }
//             if (node.right) {
//                 queue.push(node.right)
//             }
//         }
//     }
//     del(val) {
//         return this.root = this.remove(val,this.root)
//     }
//     remove(val, current) {
//         console.log('hey')
//         if (val > current.data) {
//            current.right = this.remove(val,current.right)
//         } else if (val < current.data) {
//             current.left = this.remove(val,current.left)
//         } else {
//             if (!current.left && !current.right) {
//                 return null
//             }
//             if (!current.left) return current.right
//             if (!current.right) return current.left
//             let min = this.min(current.right)
//             current.data = min.data
//             current.right = this.remove(min.data,current.right)
//         }
//         return current
//     }

//     min(current = this.root){
//         while(current.left){
//             current = current.left
//         }
//         return current
//     }
//     hightTree(current = this.root) {
//         if (!current) return -1
//         return 1+ Math.max(this.hightTree(current.left),(this.hightTree(current.right)))
//     }
//     isvalid() {
//         let prev = -Infinity
//         function isValid(node) {
//             if (!node) return true
//             if (!isValid(node.left)) return false
//             if (prev >= node.data) return true
//             return isValid(node.right)
//         }
//         return isValid(this.root)
//     }
// }
// const bst = new BST();
// console.log(1)
// bst.insert(20)
// console.log(2)
// bst.insertIterative(108);
// console.log(3)
// bst.insertIterative(105);
// console.log(4)
// bst.insertIterative(123);
// bst.insertIterative(102);
// bst.insertIterative(122);
// bst.insertIterative(128);
// bst.insertIterative(90);
// bst.insertIterative(104);
// bst.insertIterative(125);
// bst.insertIterative(132);
// bst.insertIterative(80);
// bst.insertIterative(80);
// bst.insertIterative(95);
// bst.del(80)
// bst.right = 1
// // bst.del(80)

// // console.log(bst.min())
// console.log(bst.hightTree())
// bst.insert(609)
// // bst.bfs()
// console.log(bst.search(500))
//     bst.inorder();
// console.log(bst.isvalid())


// trie

// class Node{
//     constructor() {
//         this.child = {}
//         this.isEnd = false
//     }
// }
// class Trie{
//     constructor() {
//         this.root = new Node()
//     }
//     insert(value) {
//         let current = this.root
//         for (let val of value) {
//             if (!current.child[val]) {
//                 current.child[val] = new Node()
//             }
//             current = current.child[val]
//         }
//         current.isEnd = true
//     }
//     autocmpletion(pref) {
//         let result = []
//         let current = this.root
//         for (let val of pref) {
//             if(!current.child[val]) return []
//         }
//         function dfs(node,pref) {
//             if (node.isEnd) {
//                 result.push(pref)
//             }
//             for (let key in node.child) {
//                 dfs(node.child[key],pref + key)
//             }
//         }
//         dfs(current, pref)
//         return result
//     }
// }
// let trie = new Trie()
// trie.insert('arun')
// trie.insert('aryan')
// trie.insert('aran')
// trie.insert('afeeda')
// trie.insert('arjun')
// trie.insert('aflah')
// trie.insert('amritha')
// trie.insert('ismail')
// trie.insert('afmun')
// trie.insert('aksh')
// trie.insert('akshay')
// console.log(trie.autocmpletion(''))

// let arr ='malayalam'
// function isPalidrome(arr, left=0, right=arr.length-1) {
//     if (left >= right) return true
//     if (arr[left] != arr[right]) return false
//     return isPalidrome(arr,left+=1,right-=1)
// }
// console.log(isPalidrome(arr))

// let str = 'arun'
// function reverse(str,i=str.length-1) {
//     if (i < 0 ) return ''
//     return str[i] + reverse(str,i-1)
// }
// console.log(reverse(str))

// let stack = [1, 2, 3, 45, 6, 7, 8]
// function midd(stack) {
//     let stack2 = []
//     let mid = Math.floor(stack.length - 1 / 2)
//     let i = stack.length
//     while (stack.length > 1) {
//         let val = stack.pop()
//         if (i != mid) {
//             stack.push(val)
//         }
//         i--
//     }
//     console.log(stack.length)
// }
// console.log(midd(stack)) useEffect(() => {
//         fetch('https://jsonplaceholder.typicode.com/posts')
//             .then((res) => res.json())
//             .then((data) => setData(data))
//     }, [])
//     return (
//         <div>
//             huy
//             <ul>
//                 {
//                     data.map((item, id) => <li key={id}>{item.body}</li>)
//                 }
//             </ul>
//         </div>
//     )
// }

// export default AppuseEffect(() => {
//         fetch('https://jsonplaceholder.typicode.com/posts')
//             .then((res) => res.json())
//             .then((data) => setData(data))
//     }, [])
//     return (
//         <div>
//             huy
//             <ul>
//                 {
//                     data.map((item, id) => <li key={id}>{item.body}</li>)
//                 }
//             </ul>
//         </div>
//     )
// }

// export default App

// ult AppuseEffect(() => {
//         fetch('https://jsonplaceholder.typicode.com/posts')
//             .then((res) => res.json())
//             .then((data) => setData(data))
//     }, [])
//     return (
//         <div>
//             huy
//             <ul>
//                 {
//                     data.map((item, id) => <li key={id}>{item.body}</li>)
//                 }
//             </ul>
//         </div>
//     )
// }

// export default App

// function string(str) {
//     let splt = str.split('')
//     return sort(splt).join('')
// }
// function sort(val) {
//     if (val.length <= 1) return val
//     let midd = Math.floor(val.length / 2)
//     let left = sort(val.slice(0, midd))
//     let right = sort(val.slice(midd))
//     return merge(left,right)
// }
// function merge(left, right) {
//     let result = []
//     let i = 0
//     let j = 0
//     while (i < left.length && j < right.length) {
//         if (left[i] > right[j]) {
//             result.push(right[j])
//             j++
//         } else {
//             result.push(left[i])
//             i++
//         }
//     }
//     while (i < left.length) {
//         result.push(left[i])
//         i++
//     }
//     while (j < right.length) {
//         result.push(right[j])
//         j++
//     }
//     return result
// }
// console.log(string('afeeda'))



    // let arr = [
    //     { title: "Inception", year: 2010, genre: "Sci-Fi", ratings: [9, 8.5, 9.2] },
    //     { title: "Interstellar", year: 2014, genre: "Sci-Fi", ratings: [9.5, 9.1] },
    //     { title: "The Dark Knight", year: 2008, genre: "Action", ratings: [9.8, 9.6, 9.7] },
    //     { title: "Parasite", year: 2019, genre: "Thriller", ratings: [8.9, 9.0] },
    //     { title: "La La Land", year: 2016, genre: "Drama", ratings: [8.2, 8.5, 8.7] }
    // ]

    // for (let val of arr) {
    //     val.ratings = val.ratings.reduce((acc,curr)=>acc+curr) / val.ratings.length
    // }
// console.log(arr)
    
// const express = require('express')
// const fs =require('fs')
// const app = express()
// app.get('/home/:id/:ed1', (req, res) => {
//     let val1 = req.params.id
//     let val2 = req.params.ed1
//     sum = Number(val1)+Number(val2)
//     fs.writeFile('abc.text', val1, () => {
//         console.log('hey')
//     })
//     res.send(sum)

// })
// app.listen(3000, () => {
//     console.log('reached')
// })


// class graph {
//     constructor() {
//         this.adjList = {}
//     }
//     insert(val) {
//         if (!this.adjList[val]) {
//             this.adjList[val] = new Set()
//         }
//     }
//     addEdges(val1, val2) {
//         this.adjList[val1].add(val2)
//     }
//     dfs(start, seen = new Set(),result = []) {
//         let node = start
//         if (!seen.has(node)) {
//             console.log(node)
//             seen.add(node)
//             for (let val of this.adjList[node]) {
//                 this.dfs(val,seen,result)
//             }
//         }

//     }
//     print() {
//         for (let val in this.adjList) {
//             console.log(`${val} -> ${[...this.adjList[val]]}`)
//         }
//     }
// }
// let grp = new graph()
// grp.insert(50)
// grp.insert(70)
// grp.insert(40)
// grp.insert(90)
// grp.insert(110)
// grp.addEdges(50, 70)
// grp.addEdges(50, 40)
// grp.addEdges(40, 70)
// grp.addEdges(40, 90)
// grp.addEdges(70, 40)
// grp.addEdges(50, 110)
// grp.dfs(40)
// grp.print()

//              map

// function map(arr, callback) {
    //     let result = []
    //     for (let i = 0; i < arr.length; i++){
//         let val = callback(arr[i], i)
//         result.push(val)
//     }
//     return result
// }
// function callback(val) {
//     return val * 2
// }
// console.log(map(arr,callback))


// let arr = [12, 3, 3, 4, 5, 566, 65, 54, 75]

// function filter(arr, callback) {
//     let res = []
//     for (let i = 0; i < arr.length; i++){
//         let ans = callback(arr[i], i)
        
//         if (ans) {
//             res.push(arr[i])
//         }
//     }
//     return res
// }
// function callback(val, i) {
//     return val % 2 ==0
// }
// console.log(filter(arr,callback))