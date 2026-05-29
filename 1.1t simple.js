let n=1234,r=0,s=0;

while(n){
  let d=n%10;
  r=r*10+d;
  s+=d*d;
  n=Math.floor(n/10);
}

console.log(r>s?"Reverse Wins":"Square Sum Wins");