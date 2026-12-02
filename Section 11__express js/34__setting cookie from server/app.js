import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()
const PORT = 4000


app.use(cookieParser())
app.use(
  cors({
    origin: "http://127.0.0.1:5501",
    credentials:true
  }),
);

app.get('/',(req,res)=>{
  console.log(req.cookies)
  // res.set({

  //   "Set-Cookie": [
  //     `name=krishna;SameSite=None;secure`,
  //     `email=krishna@gmail.com;SameSite=None;secure`,
  //   ],
  // });
  res.cookie('name','Krishna',{
    sameSite:'none',
    secure:true,
    maxAge:60*1000*60
  })
  res.cookie('email','krishna@gmail.com',{
    sameSite:'none',
    secure:true,
    maxAge:60*1000*60
  })
  res.cookie('age',45,{
    sameSite:'none',
    secure:true,
    maxAge:60*1000*60
  })
  res.json({message:"Hello world"})
})

app.listen(PORT,'0.0.0.0',()=>{
  console.log(`Listening on port ${PORT}`)
})