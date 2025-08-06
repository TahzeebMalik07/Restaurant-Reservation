import app from "./app.js";

app.listen(process.env.PORT, ()=>{
  console.log( `server Running on PORT ${process.env.PORT}`);
});
