const arr = ['shakshi' , 'Vanshika' , 'Fizaa' , 'Heva'];
console.log("Original Array ");
console.log(arr);


arr.push("Daksha");
console.log("Push");
console.log(arr);

const removed = arr.pop();
console.log("Pop");
console.log(removed);
console.log(arr);

arr.unshift("sakiii");
console.log("UNshift");
console.log(arr);

const remove =arr.shift();
console.log("Shift ");
console.log(remove);
console.log(arr);


const hello = arr.splice(2 , 1 , "bhumi" , " priyaa");
console.log("Splice");
console.log(hello);
console.log(arr);

const reve = arr.reverse();
console.log("Reversed");
console.log(arr);

let marks = [90 , 80 , 70 , 50 , 30 ];
console.log(marks);

console.log("length");
console.log(marks.length);


console.log("To String ");
console.log(arr.toString());

console.log("Position");
let pos = marks[2];
console.log(pos);

console.log("delete ");
console.log(marks);
const deleted = delete marks[1];
console.log(marks);
console.log(deleted);


console.log("adding elemeent");
console.log(marks);
marks[1] = 90 ;
console.log(marks);


console.log(arr.concat(marks));

console.log(marks.includes(90));

marks.sort();

const num = [90,78,45,23,12]
console.log("mapp ")
const square = num.map(myfunction);
console.log(square);
function myfunction(value , index , Array){
    return value * value ; 
}

console.log(" Voting ");
const voting = num.filter(myfunctionn);
console.log(voting);
function myfunctionn(value , index , Array){
    return value > 18 ; 
}


console.log(" SUM  using reduce  ");
const Sum = num.reduce(myfunctionn);
console.log(Sum);
function myfunctionn(total , value , index , Array){
    return total + value  ; 
}


console.log("joinn by ~ ");
console.log(num.join("~"));


arr.forEach(x => console.log(x));

console.log(num.at(4));
console.log(num.at(-4));


console.log(num.copyWithin(2,0,2));

let found = num.find(n => n > 50); 