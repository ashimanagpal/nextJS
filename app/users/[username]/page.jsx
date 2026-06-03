
const dynamicRoute = async (props) => {
    const user = await props.params;

    return (
        <div>
        <h1> User: {user.username} </h1>
        </div>
    )
}

export default dynamicRoute;