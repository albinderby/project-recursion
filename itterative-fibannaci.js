function fibs(number){
let array=[0,1];
if(number==1)return [0];
else if(number==2)return array;

while(array.length!==number){
 const index=array.length-1;
array.push(array[index]+array[index-1]);
}
return array;
}

console.log(fibs(3));
console.log(fibs(4));
console.log(fibs(1));
console.log(fibs(8));

