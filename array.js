const myArr=[1,2,3,4];
const marvel_heros=["thor","ironman","spiderman"];
const dc_heros=["superman","flash","batman"];


//marvel_heros.push(dc_heros)//array ke andar array ayega


//console.log(marvel_heros);

// const all_heros=marvel_heros.concat(dc_heros);//  ek hi array dega
//console.log(all_heros);

const allnewheros=[... marvel_heros,...dc_heros];
//console.log(allnewheros);

const arr=[1,2,3,[4,5,],6,[7,8,9,[1,2,3,[4,5,6]]]];//sab arr ko split kar dega ek hi array me 
const realarr=arr.flat(Infinity);
//console.log(realarr);


console.log(Array.isArray("Avkesh"));
console.log(Array.from("Avkesh"));//string ko array me convert karta hai
