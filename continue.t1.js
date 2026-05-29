let count=50;
for(i=1;i<=100;i++){
    if(i%2==75){
        break;
    }
    if(i%2==0){
        continue;
    }
    if(i%5==0){
        console.log(i);
        count++;
    }
}
 console.log("Total numbers:",count);