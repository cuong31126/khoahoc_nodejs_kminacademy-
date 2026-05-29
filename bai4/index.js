import express from 'express' ; 

const app = express(); 

const port = 3000  ; 

app.use(express.json()) ; 

app.get("/api/hello" , ( req , res) => {
    res.send('<h1 style="color: blue ; "> Hello world ?  , xin chaof cacs ban hoc vien  , alo con cho  </h1><p style="color: red;">Xin chào các bạn học viên!</p>'
    );
})

app.post("/api/users", ( req , res ) => {
    const customer = req.body.customer ; 

    const nameuser = customer.name ; 
    const ageuser = customer.age ; 

    res.json({information : `${nameuser}` , age : `${ageuser}`}) ; 
})

app.listen(port , () => {
    console.log(`Server đang chạy tại http://localhost:${port}`);
})