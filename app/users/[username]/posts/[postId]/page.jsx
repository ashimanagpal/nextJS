
const dynamicNestedRoute = async (props) => {
    console.log(props, props.params);
    const user = await props.params;

    return (
        <div>
        <h1> Post: {user.username} </h1>
        </div>
    )
}

export default dynamicNestedRoute;