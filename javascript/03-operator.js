//arithmatic operator->

let a=6;
let b=2;

console.log(a + b)
console.log(a - b)
console.log(a * b)
console.log(a / b)
console.log(a % b)
console.log(a ** b) 


//unary operator
let a=7
console.log(a)
a++
console.log(a)
a--
console.log(a)

//assigment operator

let a=7
console.log(a)

a += 5;
console.log(a)

a -= 5;
console.log(a)

a *=2;
console.log(a)

a /= 2;
console.log(a)

a %= 2;
console.log(a)

a **= 2;
console.log(a)

//comparision operator


console.log(2==2)//true
console.log(3 !=3)//false
console.log(2==='2')//strictly equal to
console.log(2!=='2')//true
console.log(2 > 2)//false
console.log(3 >= 3)//true
console.log(2 <= 2)//true
console.log(3 < 5)//true

//logical operator

let x=3;

//logical AND (&&)->

console.log(x < 5)&&(x > 0)
console.log(x < 5)&&(x > 6)

//logical OR(||)->

console.log(x < 2)||(x > 5)
console.log(x < 3)||(x > 0)

//logical NOT(!)

console.log(!(x == 2))
console.log(!(x < 2))