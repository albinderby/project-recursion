function febRec(number){    
    if(number<=1){
        return [0];
    }
    if(number==2)return [0,1];

    const arr=febRec(number-1);
    currentFibonacci=arr[arr.length-1]+arr[arr.length-2];
    arr.push(currentFibonacci);
    return arr;
}

console.log(febRec(8));
