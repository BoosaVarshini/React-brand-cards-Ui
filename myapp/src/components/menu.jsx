function VegMenu(){
    return (
        <ol>
            <li>panner biryani</li>
            <li>brinjal biryani</li>
            <li>jackfrit biryani</li>
        </ol>
    )

}
function NOnVegMenu(){
    return(
        <ol> 
            <li>mutton biryani</li>
            <li>fish biryani</li>
            <li>chicken biryani</li>
        </ol>
    )
}
function Menu(){
    return(
        <div>
            <vegMenu/>
            <NonVegMenu/>
        </div>
    )
}
export default Menu;