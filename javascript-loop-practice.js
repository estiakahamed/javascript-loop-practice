let sumResult=0;
for(let sum=1;sum<=50;sum++){
    if(sum%3==0 && sum%4==0){
        console.log(sum)
        sumResult=sumResult+sum;
    }
}
console.log(sumResult)