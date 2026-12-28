//object literals


const jsuser={
    Name:"Avkesh",
    Age:19,
    Gender:"Male",
    Location: "gurugram",
    Email:"vikram@gmail.com"
}

//console.log(jsuser); //pura object 
//console.log(jsuser.Email);// email only
//console.log(jsuser["Email"]);// most valid hai

jsuser.Email="avkesh@gmail.com";
//Object.freeze(jsuser);// freeze karne se value change nahi hota hai
//console.log(jsuser);


jsuser.greeting=function(){
    console.log(`hello js user,${this.Name}`);
}

console.log(jsuser.greeting());
