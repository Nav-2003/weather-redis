import {client} from './client'
import dotenv from 'dotenv';

dotenv.config();
const API=process.env.WHETHER_API

import express from 'express';
const app=express();

app.get('/weather/:location',async(req,res)=>{
     try{
     const location=req.params.location;
      const LOCATION=await client.get(location)
      if(LOCATION){
            const data=JSON.parse(LOCATION);
            return res.json(data);
      }
      const url =`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API}&units=metric`;
      const result=await fetch(url)
      const data=await result.json();
      const detail={
            discription:data.weather[0].description,
            tempreature:data.main.temp,
            humidity:data.main.humidity,
            location:data.name,
            country:data.sys.country
      }
      await client.set(location,JSON.stringify(detail),"EX",60);
      return res.json(detail)
}
      catch(e){
            res.send("Enter the place correctly");
      }
})


app.listen(3000);   