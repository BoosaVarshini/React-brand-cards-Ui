import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Card from './components/card'
let arr=[
  {color:'#FFC6CD',img:"https://b.zmtcdn.com/data/o2_assets/d1eee2be61cf47e2332cb7c49475c0981739777714.png",title:"zomato",des:'Get the app now to start ordering your favorite dishes!'},
  {color:'#FFEEAF',img:"https://b.zmtcdn.com/data/o2_assets/071cb96db84f20eea3a39804e113bdee1739777655.png",title:"blinkit",des:'Choose from 30,000+ products &amp; get them delivered at your doorstep'},
  {color:'#DFCFFF',img:"https://b.zmtcdn.com/data/o2_assets/b750e7c0113f10cc6b3cec658c7229d71770799109.png",title:"district",des:'The best of events, movies, dining, and everything you love!'},
  {color:'#FFC6CD',img:"https://b.zmtcdn.com/data/o2_assets/9207cd0fc68c4ac55cfd3bfa00c02a351739777699.png",title:"hyperpure",des:'Offering complete supply chain solution for your restaurant'},

]
createRoot(document.getElementById('root')).render(
 
    <div style={{display:'flex',flexWrap:'wrap'}}>
    <Card prop={arr[0]}/>
    <Card prop={arr[1]}/>
    <Card prop={arr[2]}/>
    <Card prop={arr[3]}/>
    </div>
 
)
