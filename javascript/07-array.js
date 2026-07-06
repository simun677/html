//array->

//let arr =[23,45,78,90,84,53,32,21,41]
//console.log(arr)
//console.log(arr.length)
//console.log(arr[0])
//console.log(arr[4])
//console.log(arr[6])

// loop over an array->

let heros =["iron man","bat man","spyder man","super man"]
for(let i=0;i<heros.length;i++){
    console.log(heros[i])
}

//array methods->
let fooditems =["burger","pizza","momos","pani-puri"]
console.log(fooditems)
fooditems.push("dahibara")
console.log(fooditems)
fooditems.pop()
console.log(fooditems)
fooditems:unshift("poha")
console.log(fooditems)
fooditems.shift()
console.log(fooditems)

//to string()->

//let marks =[34,56,78,90,43]
//console.log(marks)
//let mark = marks .toString()
//console.log(mark)

//concat->

let food =["burger","pizza","momos","pani-puri"]
let drink=["mocktail","cocktail","mozito"]
let vegetable=["potato","onion","brinjal"]
let res= food.concat(drink)
console.log(res)
let res1=[food+drink+vegetable]
console.log(res1)

//slice
let arr=[23,45,78,90,54,43,32,21]
console.log(arr.slice(2,5))//78,90,54
console.log(arr.slice(0,6))//23,45,78,90,54,43
console.log(arr.slice(4,8))//54,43,32,21
console.log(arr.slice(2))//78,90,54,43,32,21
console.log(arr.slice(-3))//43,32,21
console.log(arr.slice(-2,2))//54,43

//splice->

let months=["jan","mar","april","june"]
console.log(months)
months.splice(2,0,"feb")
console.log(months)
months.splice(4,0,"may")
console.log(months)
months.splice(0,1)
console.log(months)




