export default function Child(props)
{
    const hide =()=>
    {
     <p>u clicked me</p>   
    }
    
    return(
        <div>
            <p>Name:{props.name}</p>
            <p>age:{props.age}</p>
            <button onclick={hide}>hidehome</button>

        </div>



    )

}