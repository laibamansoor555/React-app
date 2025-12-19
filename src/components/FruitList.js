function List(props){
    return(
        <div className="list-box">
            <h1>🍉 My Fruit List</h1>
        <ul>
            {props.items.map((fruit, index) => (
                <li key={index}>{fruit}</li>
            ))}
        </ul>
      </div>  
    )

}
export default List;