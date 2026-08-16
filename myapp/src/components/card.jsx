function Card(a){
    console.log(a.prop)
    
    return (<div style={{padding:'20px',border:'1px solid red',width:'300px',height:'450px',borderRadius:'15px',backgroundColor:a.prop.color}}>
            <img style={{width:'250px',borderRadius:'10px'}} src={a.prop.img}/>
            <h2>{a.prop.title}</h2>
        
            <p>{a.prop.des}</p>
            <span>Check it out </span>
            </div>)
}
export default Card