const mynums=[1,2,3,4,5,6,7,8,9,10]
//const newnums=mynums.filter((num)=>num>4)
//console.log(newnums);


const newnums=[]
mynums.forEach((num)=>{
    if(num>4)
     newnums.push(num);
 })

 //console.log(newnums);


 let Friends=[
    {
     Name:"Avkesh",
     Age:20,
     Gender:"male",
     Education:"B.Tech"
    },
     {
     Name:"Abhishek",
     Age:19,
     Gender:"male",
     Education:"B.Tech"
    },
     {
     Name:"Himanshu",
     Age:20,
     Gender:"male",
     Education:"MBBS"
    },
     {
     Name:"Rishabh",
     Age:19,
     Gender:"male",
     Education:"BA"
    },
     {
     Name:"Shikha",
     Age:20,
     Gender:"female",
     Education:"B.Sc"
    },
     {
     Name:"Anoop",
     Age:19,
     Gender:"male",
     Education:"B.Sc"
    },
     {
     Name:"Tripti",
     Age:21,
     Gender:"female",
     Education:"B.Tech"
    },
     {
     Name:"Arohan",
     Age:10,
     Gender:"male",
     Education:"class 2"
    },
 ];

 let array=Friends.filter((details)=>details.Age>=10)
     
 
array=Friends.filter((details)=>details.Gender==="male" && details.Age>=20 || details.Education==="B.Tech")
// console.log(array);



const number=[1,2,3,4,5,6,7,8,9,10]
//...............chaining...............

const newnumber=number
       .map((num)=>num*10)
       .map((num)=>num+1)
       .filter((num)=>num>50
    )

 
//console.log(newnumber);

//....................reduce..................


const totalAge=Friends.reduce((acc,item)=>acc+item.Age,0)


console.log(totalAge); // output=>148