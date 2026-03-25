const express=require("express");
const app=express();
const ExpressError=require("./ExpressError")

// app.use((req,res,next)=>{
//     console.log("Hi I am 1st middleware");
//     next();
// });
// app.use((req,res,next)=>{
//     console.log("Hi I am 2nd middleware");
//     next();
// })

const checkToken=(req,res,next)=>{
    let{token}=req.query;
    if(token==="giveaccess"){
        next();
    }
    throw new ExpressError(401,"ACCESS DENIED!")
};


app.get("/api",checkToken,(req,res)=>{
    res.send("data");

})

// app.use((req,res,next)=>{
//     console.log("I am only for random");
//     next();
// })




app.get("/",(req,res)=>{
    res.send("Hi I am root!");
})
app.get("/random",(req,res)=>{
    res.send("This is a random page")
})

app.get("/err",(req,res)=>{
    abcd=abcd;
})

app.get("/admin",(req,res)=>{
    throw new ExpressError(403,"Access to admin is forbidden")
})

app.use((err,req,res,next)=>{
    let{status=500,message}=err;
    res.status(status).send(message);
})
// app.use((err,req,res,next)=>{
//     console.log("-----ERROR 2 middleware------");
//     next(err);
// })


//logger-morgan
// app.use((req,res,next)=>{
//     req.time= new Date(Date.now()).toString();
//     console.log(req.method,req.host,req.path,req.time);
//     next();
// })

//404
// app.use((req,res)=>{
//     res.status(404).send("Page not found!")
// })

app.listen(8080,()=>{
    console.log("Server listening to port 8080");
});