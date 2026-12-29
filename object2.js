const tinderuser={
    Id:"1",
    Name:"Avkesh",
    Email:"vicky@gmail.com",

}
const shikhu={

}
shikhu.id="1235"
shikhu.name="shikha"
shikhu.age=18
 const merging={...tinderuser,...shikhu};//object combine
//console.log(merging);
const merge=Object.assign({},tinderuser,shikhu);// second method  Object.assignyou can use{} or not
//console.log(merge);


const Avkesh={//object ke andar object create karna 
    Fullname:{
        UserFullname:{
                firstname:"Avkesh",
                secondname:"shikhu",
                Email:"shikhu@gmail.com",
                Age:20
        }
    }
}

//console.log(Avkesh.Fullname.UserFullname);

//console.log(Object.keys(tinderuser));
//console.log(Object.values(tinderuser));
//console.log(Object.entries(tinderuser));



console.log(Object.keys(Avkesh));
console.log(Object.values(Avkesh));
console.log(Object.entries(Avkesh));