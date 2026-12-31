
//immediately invoke function expression(iife)//

(function chai(){
    console.log("DB is connected");
})();// jab bhi do (2) iife function likho to semicolon lagana bahut jaruri hai nahi to error ayega

(()=>(
    console.log("Shikha is a beautiful girl")
))()