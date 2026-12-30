function Addtwonumbers(num1,num2){// num1 and num2 are  the parameters
    console.log(num1+num2);
}

Addtwonumbers(7,8) // 7,8 are the arguments 


function Addtwonumbers(num1,num2){// num1 and num2 are  the parameters
    //let result=num1+num2;
   // return result;
   return num1+num2;
}



const result=Addtwonumbers(7,8)
//console.log("result =",result);
   

function loginuser(username){
    if(!username){
        console.log("please enter a username");
        return 
    }
    return `${username} just logged in` // variable lene ke liye $ use kiye hai
}
 
//console.log(loginuser("Avkesh Vikram"))
//console.log(loginuser())// if condition ke liye 


function calculateCartPrice(...num1){//rest operator hai aur value le sakte hai
    return num1;

}

//console.log(calculateCartPrice(10,20,45,56,2))


const user={
    username:"Avkesh",
    price:199
}

function handleObject(anyobject){
   // console.log(`user name is ${anyobject.username} and price is ${anyobject.price}`)
}

//handleObject(user);// object ko print karega


handleObject({
    username:"Shikha",
    price:188
})

//output=> user name is Shikha and price is 188


const myarray=[10,20,30,40];
function returnvalue(getarray){
    return getarray[1];
}
console.log(returnvalue(myarray));//  output=>20