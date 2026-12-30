const user={
    username:"Avkesh",
    price:999,
    welcomemessage:function(){
        console.log(`${this.username}, welcome to website`);
    }
}

//user.welcomemessage();//Avkesh, welcome to website
//user.username="Shikha"
//user.welcomemessage()//Shikha, welcome to website

//console.log(this);//{} output


function arya(){

    let username="Avkesh"
   // console.log(this.username);//undefined
    
}
arya()

//..................Arrow Function.........................//

/*const chai=()=>{
    let username="Avkesh"
    console.log(this.username);
} */
/*
const add=(num1,num2)=>{//method 1
        return num1+num2
    }
    console.log(add(8,9));

 */

   // const add=(num1,num2)=> num1+num2    // method 2
   // console.log(add(8,9));

   const add=(num1,num2)=> (num1+num2)  // method 3
    console.log(add(8,9));
    