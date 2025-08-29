const array1=[10,20,40,41,52];
const array2=[5,15,35,60];

// this function merge to sorted array and the merged aarray is also sorted

function merge(array1,array2){

    const temp=[];
    let pointer1=0;
    let pointer2=0;

    while(pointer1<array1.length&&pointer2<array2.length){
        if(array1[pointer1]<array2[pointer2]){
            temp.push(array1[pointer1++]);
        }
        else if(array1[pointer1]>=array2[pointer2]){
            temp.push(array2[pointer2++]);
        }
    }
    while(pointer1<array1.length-1)temp.push(array1[pointer1++]);
    while(pointer2<array1.length-1)temp.push(array2[pointer2++]);
  
return temp;
}


console.log(merge(array1,array2));




// this function is using the concept of merging but in diffrent way this only take one array
// and take three part of that array the start mid and end 
// the function assume that from the start to mid as an one array 
//and the mid+1 to end as second array 
//and also make sure at this manner the array sort half 
// const array3=[23,24,30,10,20]
// const array3=[10,20,40,41,52,5,15,35,60]
// const array3=[4,5,6,2,3];
// const mid=Math.floor((0+array3.length-1)/2);
const array3=[2,1];
function merge2(start,mid,end){
    const temp=[];
    let pointer1=start;
    let pointer2=mid+1;
    let array1end=mid;
    let array2end=end;

    while(pointer1<=array1end&&pointer2<=array2end){
        if(array3[pointer1]<array3[pointer2]){
            temp.push(array3[pointer1++]);
            
        }else if(array3[pointer1]>=array3[pointer2]){
            temp.push(array3[pointer2++]);
        }
    }
    while(pointer1<=array1end)temp.push(array3[pointer1++]);
    while(pointer2<=array2end)temp.push(array3[pointer2++]);
    return temp;
}
console.log(merge2(0,0,1));
// console.log(mid);
// console.log(merge2(0,mid,array3.length-1));