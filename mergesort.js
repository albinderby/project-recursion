
function mergesort(array,start,end){
    if(start!==end){
        const mid=Math.floor((start+end)/2);
        mergesort(array,start,mid);
        mergesort(array,mid+1,end);
        merge(array,start,mid,end);
    }
}

function merge(array,start,mid,end){
    const temp=[];
    let pointer1=start;
    let pointer2=mid+1;
    let array1end=mid;
    let array2end=end;

    while(pointer1<=array1end&&pointer2<=array2end){
        if(array[pointer1]<array[pointer2]){
            temp.push(array[pointer1++]);
            
        }else if(array[pointer1]>=array[pointer2]){
            temp.push(array[pointer2++]);
        }
    }
    while(pointer1<=array1end)temp.push(array[pointer1++]);
    while(pointer2<=array2end)temp.push(array[pointer2++]);

    //this code below is for copy the sorted temp to orginal array

    let i=0;
    while(start<=end){
        array[start++]=temp[i++];
    }

}


// TESTING
const array=[[2,1,5,19,30,21,1],[3, 2, 1, 13, 8, 5, 0, 1],[105, 79, 100, 110]];
console.log(array[0]);
mergesort(array[0],0,array[0].length-1);
console.log(array[0])

console.log(array[1])
mergesort(array[1],0,array[1].length-1);
console.log(array[1])


console.log(array[2])
mergesort(array[2],0,array[2].length-1);
console.log(array[2])