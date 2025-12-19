
function Greeting({name}){
return(
    <div>
        <h2>
            {name ? `Hello ${name} 👋` : `Hello 👋`}
        </h2>
    </div>
);
}
export default Greeting;