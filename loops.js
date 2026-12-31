//for

for(let i=1;i<=10;i++){
//  console.log(`Table of ${i}`);
  for(let j=1;j<=10;j++){
    //console.log(i +'*'+ j + '=' +i*j);
    
  }
}


//break and continue

for(let t=0;t<=20;t++){
 // console.log(t);
}

//..........For of loop................

const arr=[1,2,3,4,5,6,8];
for(const num of arr){
  //console.log(num);
}
const greeting="Hello Shikha";
for(const greet of greeting){
  //console.log(`each char is ${greet}`);
}


//...........Maps...............

const map =new Map()
map.set('IN',"India")
map.set('CH',"China")
map.set('NE',"Nepal")
map.set('IND',"Indonosia")

//console.log(map);
for(const [key,value] of map){
//  console.log(key,':-',value);
  
}

//..................For in loop...............
const mylanguages={
  js:'Java script',
  cpp:'C++',
  rb:'ruby',
  c:'C language',
  csharp:'c sharp'
}
//object ke liye for in hi use karte hai  map for in se nahi likh sakte hai//
for(const langu in mylanguages){
//console.log(`my known languages is ${langu}`);

}

//............For each loop................

const coding=['C','C++','C#','java script','Java'];

coding.forEach( function (item){
 // console.log(`my language ${item}`);
})

coding.forEach((val)=>{
//  console.log(val);
})

coding.forEach((val,index,arr)=>{
  console.log(val,index,arr);
})