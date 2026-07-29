// output

console.log("Hello World")
// document.write("hello world")
// alert("hello world")

// variables is a cointainer that we use to store values
// they are 3 ways of declaring variables in js
// 1 var
// 2 let
// 3 const


var a = 100000
console.log(a)

// let b = 3000
// document.write(b)

// const c=(4000)
// alert(c+29)

// declaration and initialization
// var a , is a declaration
// a=30 is a initialization

// difference between let const and var
// var can be declared but let and const cannot be redeclared
// var and let can be reinitilized but const cannot be reinitilized

var a = 20
a = 10
console.log(a);



// exercise

// let lastname='mohamedabdi12lo'
// console.log(typeof lastname);
// console.log(lastname);

// var person1={
//     name:'ahmad',
//     phonenumber:'073848384u48',
//     marks:{
//         math:80,
//         kisw:90
//     },
// }
// console.log(person1.marks);


// 2nd topic


// data types

// two types of data types

// 1. primtives
// types of primitives
// Number
const Number = 2923232234;
console.log(typeof Number)
// String
const firstname = 'dadir';
console.log(typeof firstname)

// Boolean
const isloggin = false;
console.log(typeof isloggin)

// null,   null means nothing
const math = null
console.log(typeof math);

// undefined ,  means it is not declared or initilized
var hassan
console.log(typeof hassan);

// concentration of strings

const surname = "ali"

console.log(firstname + 3);

// string literals

console.log(`${firstname} ${surname}`)


// 2. reference
// types of reference
// Object       x-thngs of something,it stores data in key:value pair

const person = {
    firstname: "Abdikadir",
    country: "kenya",
    age: 23,
    height: 7.3,
}
console.log(person);

// arrays.   stores multiple values, arrays are zero-indexed

const cities = ["nairobi", "daresalaam", "mogadisho"]
const nums = [1, 2, 3, 4, 5, 6, 7]
console.log(nums);

console.log(cities, nums);
console.log(nums[4]);

// array methods
// push, add an array to the first;
nums.push(8)
console.log(nums);

// pop, removes array from the last element
nums.pop()
console.log(nums)

// shift, removes array from the start element
nums.shift()
console.log(nums);

// unshift, add first element
nums.unshift(1)
console.log(nums);

// map , loops over array element and returns new array
nums.map((element) => {
    console.log(element);
})

// concut, adds arrays  also he makes 2 arrays into one
console.log(cities.concat(nums))

// indexof, gets the index of an element in an array
console.log(nums.indexOf(4))



// sort, sort the element from small to large
console.log(nums.sort())

// reverse, sort the element from large to small
console.log(nums.reverse())

// includes, checks the array if it cointains an element
console.log(nums.includes(2))
console.log(nums.includes(10))

// FUNCTIONS a block of code that perform certain task
// types of function

// 1. normal function

function greet() {  //function declaration
    console.log('salaam');
}

greet() //function call

//argument and parameters
function greet(w) {  // w is a parameter
    console.log(w);

}
greet('hi') // 'hi'is an argument

function sum(a, b, c) {
    console.log(a + b + c);

}

sum(200, 100, 67)

//  exercise

function multiple(f, d) {

    console.log(f * d);
};
multiple(25, 25)

function div(a, z) {
    console.log(a / z);

}
div(100, 2)

// 2. arrow function

const meet = (a) => {
    console.log(a);

}
greet('salaam')

// exercise

const add = (x, y) => {
    console.log(x + y);

}
add(10, 10)

const multiply = (a, b) => {
    console.log(a * b);

}
multiply(20, 20)


const divide = (q, w) => {
    return q / w

}
console.log(divide(30, 2)
);


//loops
// types of loops
// 1.for loops

for (let index = 0; index < 10; index++) {
    console.log(index);
}

for (let index = 5; index <= 15; index++) {
    console.log(index);

}
const names = ['bahja', 'dadir', 'hamza', 'liban']
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}


// for(let margin=0; margin<=10; margin++){
//     console.log(margin);


// }


// let index=0;decrelation
// index ++ is an increment; index=index+!
// index-- is a decrement; index-=index-1


// 2. while loop

let c = 4;
while (c < 5) {
    console.log(c);
    c++;
}


// 3. do while loop

let d = 10;

do {
    console.log(d);
    d++;

}
while (d < 7) 
    // condition


//condition statement // decision making

//1. IF, has only one bock

let age = 35
if (age < 18)
    console.log('he/or she cannot vote');

//2. IF and ELSE has two blocks
if (age < 18) {
    console.log('he/or she cannot vote');
}
else {
    console.log('he/or she can vote');
}

//3. IF ELSE IF...ELSE IF ELSE
if (age >= 0 && age <= 18) {
    console.log('teenager');

}
if (age >= 18 && age <= 35) {
    console.log('youth');

}
if (age >= 35 && age <= 60) {
    console.log('middleage');

}
if (age >= 60 && age <= 100) {
    console.log('retired');

}
if (age >= 100 && age <= 200) {
    console.log('old');

}
else {
    console.log('invalid');

}

//exercise

//Write a JavaScript program that checks if a number is divisible by both 3 and 5 using an if...else structure

const divby3and5 = 15
if (divby3and5 % 3 == 0 && divby3and5 % 5 == 0) {
    console.log('number is divisible by 3 and 5');

}
else {
    console.log('number is not divisible by 3 and 5');
}

//3. Write a JavaScript program that checks whether a given year is a leap year using if...else.

const year = 2024
if (year % 4 == 0 && year % 100 !== 0 || year % 400 == 0) {

    console.log('it is a leap year');

}
else {
    console.log('it is not a leap year');

}

//4. Write a program that takes a student's score and prints the grade:
//A: 80–100
//B: 60–79
//C: 40–59
//D: below 40
//Use if...else if...else.

const score = 85
if (score >= 80 && score <= 100) {
    console.log('GRADE: A');
}
if (score >= 79 && score <= 60) {
    console.log('grade :B');
}
if (score >= 59 && score <= 40) {
    console.log('grade: C');
}
if (score <= 40) {
    console.log('grade: D');
}
else {
    console.log('invalid score');

}

//5. Write a JavaScript program that reads a number and prints whether it is positive, negative, or zero using if...else if...else.
let number = 5
if (number >= 0) {
    console.log('it is positive');


} else (
    console.log('it is not positive')


)

//6. Write a program that takes a number and checks if it is even or odd using an if...else statement.

const no = 5
if (no % 2 == 0) {
    console.log('it is even');


} else (
    console.log('it is not even')

)
//OPERATORS

//numerical operators
// +, -, *, /, %
console.log(1 + 1);
console.log(1 - 1);
console.log(1 / 1);
console.log(1 % 1);


// comparison operators
// ==, <=, >=
console.log(1 == 1);
console.log(1 >= 2);
console.log(1 <= 2);

//logical operators
// AND &&, is true if both conditions are true
// OR ||, is true if ine condition is true
// NOT !, make false true and make true 


//next lesson; DOM(DOCUMENT OBJECT MODULE)

// Console.log(document.GetElementById('heading 1))

// GetElementById

// const heading1 =document.getElementById('heading1');
// console.log(heading1);

// //DOM manipulation

// heading1.textContent='heading1 changed by js'
// console.log(heading1.textContent);

//getelementbyclassname

// const heading1=document.getElementsByClassName('heading1')
// console.log(heading1);

// for(let i =0; i< heading1.length; i++){
//     console.log(heading1[i].textContent);
// }



// querry selector

// const headin1= document.querySelector('#headin1');
// console.log(headin1);
// const heading1 =document.querySelector('.heading1');
// console.log(heading1);

// EVENT LISTENER

// const named =document.getElementById('name')
// console.log(named);

// const click =document.getElementById('clicks')
// console.log(click);

// click.addEventListener('click',()=>{
//  // add css using js
// //  named.style.border= '1px solid red'
// //  named.style.padding= '10px'
// //  named.style.fontSize= '36'
// //  named.style. color= 'purple'


// named.textContent=('success')
// // named.classList.add('active')
// // named.classList.remove('active')
// named.classList.toggle('active')


// })

//const card=document.getElementById('card');
// const showcard=document.getElementById('showcard');

// card.addEventListener('click', ()=>{
//     // showcard.style.display='block'
//     showcard.classList.toggle('dadir')

// })


// const btn= document.getElementById('btn')
// btn.addEventListener('click',()=>{

// //     const div =document.createElement('div')
// // div.innerHTML=`  <div>
// //         <h1>hello world</h1>
// //         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero nam itaque ab sunt ipsam, quos nobis ipsum magni? Minus ipsam excepturi, voluptates tempora delectus hic? Commodi vitae id deleniti corporis.</p>
// //         <button class="remove">remove</button>        
// //     </div>`
// // document.body.appendChild(div)


// // const remove = document.querySelector('.remove');
// // remove.addEventListener('click', ()=>{
// //    remove.parentElement.remove() 
// // })
// // })

//exercise
// 1. Add a button (toggle) that changes the background color between white and black each time it’s clicked.
// 2. Make a button (btn9) that appends a new list item to an unordered list (list1) every time it’s clicked.
// 3. Add a button with id btn4. When clicked, increase the font size of a paragraph (text2) by 2px.
// 4. Create two buttons (btn5 and btn6). btn5 makes an image (img1) visible, and btn6 hides it.
// 5. Add an input field (input1) and a button (btn7). When the button is clicked, display the input value inside a paragraph (output1).

// question 1
//1. Add a button (toggle) that changes the background color between white and black each time it’s clicked.

// const btn7 = document.getElementById('btn7')
// btn7.addEventListener('click', () => {
//     document.body.classList.toggle('hamza')

// })

// question 2
// 2. Make a button (btn0) that appends a new list item to an unordered list (list1) every time it’s clicked.

// const btn0 = document.getElementById('btn0');
// const list1 = document.getElementById('list1');

// btn0.addEventListener('click', () => {
//     const newlist = document.createElement('li');
//     newlist.textContent = 'newlist';
//     list1.appendChild(newlist);


// })

// const btn9 = document.getElementById('btn9');
// const list1 = document.getElementById('list1');

// btn9.addEventListener('click', () => {
//   const newItem = document.createElement('li'); // create a new list item
//   newItem.textContent = 'New Item'; // set the text inside the <li>
//   list1.appendChild(newItem); // add it to the <ul>
// });





// question 3
// 3. Add a button with id btn4. When clicked, increase the font size of a paragraph (text2) by 2px.

// const btn4 = document.getElementById('btn4')
// const text2 = document.getElementById('text2')

// btn4.addEventListener('click', () => {
//     // text2.style.fontSize+='10px';
//     text2.style.fontSize = text2.style.fontSize + '10px';
// });


// question 4
// 4. Create two buttons (btn5 and btn6). btn5 makes an image (img1) visible, and btn6 hides it.

// const btn5 = document.getElementById('btn5')
// const btn6 = document.getElementById('btn6')
// const img1 = document.getElementById('img1')

// btn5.addEventListener('click', () => {
//     img1.classList.remove('jaja')

// })
// btn6.addEventListener('click', () => {
//     img1.classList.add('jaja')
// })
// question 5
// 5. Add an input field (input1) and a button (btn11). When the button is clicked, display the input value inside a paragraph (output1).

// const btn11=document.getElementById('btn11')
// const input1=document.getElementById('input1')
// const output1=document.getElementById('output1')

// btn11.addEventListener('click',()=>{
//    const input1=document.getElementById('input1').value
//    output1.textContent=input1
// })


const myform=document.getElementById('myform');
const result=document.getElementById('result');

myform.addEventListener('submit',(e)=>{
    e.preventDefault();
    const inputvalue=document.getElementById('inputvalue').value;
    result.textContent=inputvalue;
})

const btn5=document.getElementById('btn5');
btn5.addEventListener('click',()=>{
    document.body.classList.toggle('guuled');
})


const changeresult=document.getElementById('changeresult')
const changeinput=document.getElementById('changeinput')

changeinput.addEventListener('input',()=>{
    changeresult.textContent= changeinput.value;

})










































