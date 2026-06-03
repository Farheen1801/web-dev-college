//basics of javascript variable, control structure, loop:
console.log("its a program");        // for printing
console.log("its a program that running");
console.log("its a programssssssss");
console.log("its a program");
// variables
let x = undefined;
console.log(x);
var y= 22;
{
    let y=30;
    console.log(y);
}
console.log(y);         // here y will be 22 

var f= 336;
{
    var f=3;
    console.log(f);
}
console.log(f);       // here y will be 3

// control structures

let p=18;
if(p<5){
    console.log("im lesser number");
}
else if(p<20){
    console.log("im less than 20 number");
}
if(p<5){
    console.log("im greater number");
}

//Ternary operator

   (p>20)?console.log(2):console.log(3);
   (p==0)?console.log("zero"):
   (p<0)? console.log("negative"): console.log("positive");
   
// Loops

//for loop
let i=0;
for(i=0;i<=100;i++){
    console.log(i);
}
// for in loop
let o={
name:"far",
class:"cse"
}
for(const key in o){
    console.log(key);
}
//for of loop
let n="farheen";
for(const x of n){
    console.log(x);
}
//while loop
let q=5;
while(q<10){
    console.log(q);
    q++;
}

//Functions
  function add (a,b){
    console.log("addition is" ,a+b);
    return a+b;
  }
  let res=add(20,30);


  function adddef (a,b,c=30){       /// using default parameter
    console.log("addition is" ,a+b+c);
    return a+b+c;
  }
  let res1=adddef(20,30);
  let res2=adddef(20,30,40) // externally value of c rewrites deafult parameter 

  // arrow function
  const addi=(a,b)=>{
    console.log("sum is ",a+b ,"and value is by arrow func");
  }
  addi(30,80);