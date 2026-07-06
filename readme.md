syllabus in your tranning:-

frongted part->

1. HTML(structuring the website)
2. CSS (styling the web pages) 
   - Bootstrap (light weight framework)
   - Tailwind (light weight framework)
3. Javascript(Building logic/function)
    - React JS(library of JS)
    - Next JS (framework of React JS)

Backend part ->

4. Node JS
   - Express JS (framework)

 Database part ->

 MongoDB
   - Mongoose (framework) 

   API Integration &Security ->

6. restFul API integration
 7. Authentication &Authorization

Artificial Ineligence -> 

8. Basic LLM's model (large language model)
9. Promt Engineering
10. ChatGPT/ OpenAI/Gemini etc..
11. AI chatbot

Deployment & Devops part ->
 
 12. Hosting in vercel, render like cloud platform 
 13. use Docker /AWS for deployement &pipeline

 Captone project

 14. building end -to -end MERN stack project
 15. AIintegration with MERN

 HTML:- 

 - HTML stands for Hyper text markup language.
 - Itis use for structuring the website.
 - HTML is a markup language because HTML contain the skesetion structure of a webpage also it buids on tags so that why we tell then HTML is markup language.
 - All the html writen through some tag line.
 - The main element /tag of HTML is <html>

 Head:-

 - in head tag we have some tag like <tittle> & some met a element .
 - <tittle> tag contain our web site tittle in the tittle bar 
 - Meta element help us to create responsive with screen size.
 - we also attached some external style sheet link in that link in that head tag.

 Body:-
 
 - Body  contain  all the page structure of a webpage.
 - we cain design  & devlopment alll the things in that body part.

 Heading:-

 - heading is a major element in our HTML page.
 - there are 6 types of header
 

























































































HTML LIST:-

- As our day to day life ,when we store some data inside a proper format that we called our list of data.
- HTML also provide a list to store data inside it.
- in HTML there are two type of list are there......

1. Unorder list->

When we store that the data in a un-orgnigeed from that called our unorder list.
- it is denoted by <ul>.
inside <ul> tag we have <li> tag .(<li> -> list item)

2. Order list->

- When  westore the data in a organiged form that called order list.
- it is denoted by <ol>.
inside <ol> tag we have <li> tag.(<li> ->list item)

ex.

- my fav. skills are-> (UL)
  - HTML
  - CSS
  - JS

- My fav. hobbies are ->(OL)
 - read news paper
 - do coding
 - reapeting

 Block level element & inline element in HTML:-

 Block level element->

 - a block len=vel element always start on a new line,and the browser automatically add some space before & after the element.
  - a block level element always takes up the full of with available.

  ex. <div>,<p>,<main>,<form>,<section> etc...

  Inline element->

  - An inline element does not start on a new line.
  - An inline element only takes up as much with as necessery.

  ex. <spam>,<level>,<buttom>,<sup>,<sub>,<>.....

  Form  in HTML:-

  - An HTML form is used to collect some user input for the data storage porpose.
  - <form> tag is a main tag of HTML form.
  - inside <form> tag we have level & input tag for  take  the user input.
  - there are some input tag like->


1. <input type="text">
2. <input type="botton">
3. <input type="checkbox">
4. <input type="color">
5. <input type="date">
6. <input type="email">
7. <input type="file">
8. <input type="hidden">
9. <input type="image">
10. <input type="month">
11. <input type="number">
12. <input type="password">
13. <input type="radio">
14. <input type="range">
15. <input type="search">
16. <input type="submit">
17. <input type="time">
18. <input type="url">
19. <input type="weak">
20. <input type="tel">

Semantic  tag in HTML:-
- writing semantic markup means understandng thr hirechy ofyour content and how both are the mechanusim will work on a web browser.



CSS:-

- CSS stands for concading stylr sheet.
- Basically CSSworks fro the designing & styling our web page.
- CSS is not a programming language,it's a stylling language...
- syntax
selector {
   proprties: value; 
}

ex.
 
h1{
   color:red;
}

- in this above example h1 is the selector, color is the properties & red is the vale of the properties .
- there are 3 types of CSS are present ,like...

1. inline CSS:-

- We used inline CSSinside the tag name.
- inline CSS  are highest property by compare with other types of CSS.
- we can put our stylling by creating a "style"atribute inside the tag.

2. Internal CSS
- we used internal css inside <head> tag , by creating a <style> tag inside it.
- internal css used many cases for small codebase. 

3. External CSS

- we used external css by creating a separete CSS file and link that file in our HTML page.
- we can link the external css file by <link>.
- it is not popularly used because everyone wants to see the clean code so all files have to be separeted.

SELECTOR IN CSS:-
- selector is used to select an element for the state of designing.
- there are 5 types of selector.
1. ID Selector:
     - it is a type of selector that is used for unique designing.
     - it is denoted by"#".
2. Clss sector:
     - it is atype of selector used for the similar design in multiple element.
     - it is denoted by ".". 
3. Grpup selector:
     - it is a type of selector that used for design more than one element by creating a group.
     - it is denoted by "^".
 4. Universal selector:
      - it is type of selector that used for design whole html element is a single design.
      - it is denoted by "*".
5. Element selector:
      - it is a type of selector that used for design single element separetly.














properties of css:-

1. color:red/blue/green etc.....
2. background color:red/green/blue etc....
3. text align:left/right/center.
4. text-decoration:under line/over line/line-through.
5. font-weight:normal/bold/bolder/100/300/900 etc....
6. font family:italic/san-sarif/roboto/cursive.
7. line-height:1/2/3/4 etc....
8. text-transform:upercase/lowercase/capitalize etc....

Box model in CSS:-

- box model is use for properly placed the element in the right direcction.
-it major all the size of the perticular element and place them. 
- there are 5 types of box model are there....

1. height
2. width
3. border(border radious)
4. margin(left,right,top,bottom)
5. padding(left,right,top,bottom)

Display properties in CSS:-

- we use display properties to showcase our element in a proper form to display.
- there are 4 type of display property line....

1. display-inline -> takes only the space required by the element 
2. display-block->takes full space available in width.
3. display-inline-block ->similar to displayinline but difference is that when we apply padding over here.
4. display-none -> to remove element from the document flow. (none-nothing)

Flex-Box in CSS:-

- We can use CSS flex-box to create one dimentional design a single pages.
- flex-box have some properties like....

1. Display:flex;
2. flex-direction:row/row-reverse/column/column-reverse
3. justify-content:center/space-between/space-early/space-arround


Grid-Layout in CSS:-

- css grid layout is a two dimentional layout system for the web.
- A Grid is a collection of horizental & vertical lines creating  a pattern against which can line up our design element.
- some imp properties of grid layout.....

1. Display grid;
2. grid-templete-colomn:repeat(4,1fr)/100 200 300
3. grid gap :20px/30px etc...
4. grid-auto-rows:100px/200px etc....

CSS units:-

- basically there are multiple units in css but we will discuss some im. units.

1. px(pixel)-fixed
2. %(persentange)-persentage fully depends upon their parent elements.

ex.
rakesh-100->20%->20
bikash-1000->20%->200

3. vh(viewport height) & vw(viewport width)->it willincrease or decrease their size as per the screev size.
4. vmax(viewport maximum)->if the screen size can be squized to a phone screen so our content can be small so it break that and create a new line of content. 
5. em & rem(root units of css)->we can handel all the tag by a root element/tag so theat it would be feasible for our content.

html-sematic tags
css-animation (scale,skew,rotate,etc....)& key frames ,position property.

Position property of CSS:-

- the position properties specify the type of positioning method used for an element.

- there are 5 types of position properties are there......

1. static- default value not change their position.
2. relative - the element is positioned relative to it's normal position.
3. absolute - the element is piositioned relativeto it's ancestors.
4. fixed   -  the element is positioned rrelative to it's browser window.
5. sticky  -  the element is positioned based on the user scroll position.

Animation in CSS:-

- animation (transition) :- to change the state of objrct.

- transition enablesyouto define the transition between two states of an element.
- some important transition properties are....

1. transition property:- property ypou want to transition (font-size,color,bg color)
2. transtion duration:- 2s/3s/4s etc....
3. transition timing-function: ease-in/ease-out/ease-in-out/linear/step(4)etc....
4. transition delay:-2s/3s/4setc....

- transition -shortand (property name/duration/timing-funtion/delay) transition :font-size 2s ease-in 5s.

Animation (transform):-

- it is used to apply 2D & 3D Transformation to an element.

1. Transform (Rotate):-
  - transform: rotate(545deg/50deg etc....)
  -- rotate:45deg
  - rotatex:45deg
  - rotatey:45deg
  - rotatez:45deg

2. Transform (scale)->

  - transform:scale(2/3 etc.....)
  - transform:scale(1,2)
  - transform:scalex(0,5)
  - transform:scaley(0,5)

3. Transform (skew):-

- Transform :skew(45 deg)
- Transform :skewx(45 deg)
- Transform :skewy(45 deg)
- Transform :skewz(45 deg)

Animation (keyframe)->

- it is a spacial css role that define the different stagesof an animation over the time.

syntax:-

@keyframe spinScale{
  0%{
      transform:rotate(0deg) scalw(1);
  }
  50%{
      trasform:rotate(180deg) scale(1.5);
   }
  100%{
        trasform:rotate(3600deg) scale(2);
  }
}

- in keyframes the properties are->

- animation-duration
- animation -timinig function
- animation-delay
- animation- interaction count
- anmation-direction

note-> @keyframe is the heart of the css animation

Javascript:-

- javascript is used for building logics of a web pages.
- javascript is a high level programming language,used in both client side (frontend) as well as server side
(backend).
- javascript comes from echma script so we see the latest version of javascript in terms of echma script.
- the latest version of javascript is ES16.
- Node change of the runtime environment of javascipt.

Variable in Javascript:-

- variable is a container to store some digital data indside it.
- in javascript there are 3 types of variable are there;-

1. var:-

- var is a type of variable which is used for changing the variable nalue in latter stage.
- var is used in older browser so now ib these days we will don't use the most of the cases.

2. let:-

- let is a type of variable which is also used for changing the variable value the latter stage.
- let is a block scope/function scope so we have been used let most of the cases.

3. const-constant

rules for creating the variables name:-

- variables names are case senasetive "a" & "A" is different.
- only letter ,digit, undrescore &  character is allowed.(do not keep whitw space over here )
- only letter ,underscore or special character ($,_) should be the 1st character only .
- reserved words cannot be a variable name.
ex. for,while,var, let,console

Datatype in javascript:-

- datatype is an atribute associated with a peice of data that tells a computer system how to interprit it's value.
- in datatype we used "typeof" operator to know, what type of data it is.
- mainly in javascript thare are 2 types of datatypes are there....

1. Primitive datatype:-

- in javascript there are 7 types of primitive datatype are there....

1. Number- Number are the type of datatype those it contain some numarical values.
2. boolean- in boolean datatype we get boolean value like true/false.
3. undefined- the data is not defiend
4. Null- nothing
5. bigint- big integer value
6. string- sequence of value
7. symbol- in symbol we get one symbol of more than one value.

2. reference / non-primitive datatype

- reference are the type of dastatype which can hold multiple elemennt  in a single frane.
- there are 3 types of reference datatypes are there :-

1. Array

- array is a collection of similar type of data stored in contigious memory location.
- array index starts from "0".
ex. let arr=[34,78,90,65,43,92,34]

2. object

- object isv a reference datatype whwre we can store more than one element in a single frame ..
- mainly objects are working on (key:valuue) pair.

ex. 

let Hari={
  "name":"hari babu",
  "phone-no":6789432107,
  "address":"balasore",
  "carrier":"good"
}
- in the above example left hand side are the "keys",right hand side are thw "values" of thatt keys & hari is our object name.

3. function :- 
- funtion is a block  code that perform specific task.
- function reduce our code complexity,time & space complexity.
syntax:-
function creation->
 
 function my_schedule(){
  console.log("i wake up at 5 am")
  console.log("then take a good shower")
  console.log("eat breakfast with a cup of tea")

 }
 function calling->

 my_schedule()
  my_schedule()

operator in CSS:-

- Operator are key feature to do some task or operator some task.
ex. A+B
- In the above example A& Bare operands &"+"is the oprtators.
- in javascript, there are 5 types of operator are there.....

1. Arithmetic operator->(+,-,*,/,%,**)
2. assinment operator->(= , += ,-=, *=, /=,%=,**=)
3. comparision operator->(==,!==,<,>,<=,>=,)
4. logical operastor->logical AND (&&),Lgical OR(||)
5. unary operator->Increment(++),decrement(--)

Conditional Statement->

- to the impement some condition in the code.
- there are 3 types of conditional statyement are there .....

1. if- condiyion:-
- if condition is true then statement is true






























loops in javascript:-

- loops are used to execute a piece of code again and again'
- there are 5 types of loops are there....

1. for loop->
 
 - syntax :-
 for(initialization;condition;updation){
  statement
 }

 ex. we want to print "javascript"5 times....

 for(let i=1;i<=5;i++){
  console.log("javascript")
 }

working->

i=1->javascript
i=2->javascript
i=3->javascript
i=4->javascript
i=5->javascript

2. while loop
3. do-while loop
4. for-in loop 





  




























  string in javascript:-

  - basically string is a sequence of character used to represent text.
  - create a string -> let str ="web bocket".
  - we calculate the string length -> str. length property.
  - we calculate the string index -> str[0],str[1].......

  string literals & interpolation:-

string literals:-

- it's way to have embanded expression in string.
- it is denoted by'.'
-

string interpolation->

- to create a string by doing substitution placeholder.
- ex. string text $(expression) string text.

escape symbol in string:-

1. \n-> new line
2. \t->new tab

string methods:-

1. str.toUppercase()
2. str.tolowercase()
3. str.trim()
4. str.slice(start,(end-1))
5. str.conact(str2)
6. str. replace(oldval,newval)
7. str. replaceAll(oldval,newval)
8. str.chartArt(idx)

Array in js->

-Array is a collection of items.
- ex. let arr=["iron man","bat man","spyder man"]
- array index start from 0.
- indexing of aray -> arr[0],arr[1]etc....

lopping over an array:-

- loop -> iteraction
- syntax->
for(let i =0;i,arr.length();i++){
  statement
}

method in arrary:-







practice qs->

- for a given array with marks of student->[78,90,54,32,98,25,70].find the avarage marks of the student.
- for a given array with price of 5 items ->[789,543,590,432,489]. all the items have an offer of 10% off them .change the array to store final price after applying offer.


function in javascript:-

- it is a block of code that perform specific task ,can be invoked or called whenever we need.
- ex. (in-build function)

1. console.log("hello")->in this code .log() is a function.
2. "abc". toUpperCase()-> in this code . toUpperCase() is a function 
3. [1,2,3] push (4)-> in this code .push() is a function

- there are 2 types od function in javascript.
1. Normal function->
type a function->

// function creation->

function function_name(){
  //do some task
}
//function calling->
function_name()

->type B function

// function creation->

function function_name(parameter_1,parameter_2){
  //do some task
}
//function calling->
function_name(arg_1,arg_2)

2. Arrow function->

- it is a compact way of writting a function.
- it uses map()function to retrive the backend data ,filtter() function for filterise our data etc....

//function creation->

const function _name = (param_1,param_2)=>{
  //to do some task
}
//function calling->

function _name(arg_1,arg_2)

normal function->

function sum(a,b){
  return a+b;
}
sum(2,3)

arrow function->

const sum=(a,b)=>{
  return a+b;

  }
  sum(2,3)

  practice qs->

  1. creaate a function using the "function" keyword that takes a string as an argument & return the number of vowels in that string.(TCS)

- DOM Manipulation :-
---------------------


1. selecting with ID -> document.getElementById("myID")

2. selecting with class -> document.getElementsByClassName("myClass")

3. selecting with tag -> document.getElementsByTagName("p")

4. Query Selector ->

     - document.querySelector("id/class/tag")
     - document.querySelectorAll("id/class/tag")

5. Attributes ->

    - getAttribute(attr) -> to get the attribute value
    - setAttribute(attr, value) -> to set the attribute value

6. Insert element -> 

    - node.append(ele) -> adds at the end of the node (inside)
    - node.prepend(ele) -> adds at the start of the node (inside)
    - node.after(ele) -> adds after the node (outside)
    - node.before(ele) -> adds before the node (outside)

7. Delete element ->
 
    - node.remove(ele) -> remove the node 

- Event in JS :-
-----------------

- the change in the state of an object is known as event.
- some famous events are .....

1. Mouse Events (click, dblClick, onMouseover)
2. Keyboard Event (keypress, keyUp, keyDown)
3. Form Event (submit)
4. Print Event....

- Event Handling in JS:-
--------------------------

- syntax :-

node.event = () => {
    // handle here
}

- Event Object :-
------------------

- it is a special object that has details about the event.
- all event handler have access to the event objects properties & methods.

- syntax :-

node.event = (e) => {
    // handle here
}

- in methods you can get -> e.target, e.type etc....

- practice task :-
------------------

Q. create a toggle button that changes the screen to dark mode when clicked &  light mode when clicked again.





















































