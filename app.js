const express = require('express');
const app = express();

app.get('/', (req,res)=>{
  res.send('Client Web Application Running Successfully');
});

app.listen(3000, ()=>{
  console.log('Server Started');
});