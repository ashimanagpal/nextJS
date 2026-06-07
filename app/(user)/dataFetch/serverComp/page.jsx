
const DataFetchServer = async (props) => {
    const searchParam = await props.searchParams;
    const userName = searchParam?.name?.trim();

    await new Promise ((resolve) => {
        setTimeout(() => {
            resolve();
        }, 3000);
    });

    if (!userName) {
        return (
            <h4 className="p-2 m-2 bg-gray-100 border border-gray-400 rounded-md w-60">
                Please provide a name in the search params.
            </h4>
        );
    }

    const res = await fetch(`https://api.genderize.io/?name=${userName}`);
    const data = await res.json();
    const probability = (data.probability * 100).toFixed(2) + '%';
    console.log(data);

  return (
    <div className="p-2 m-2 bg-gray-100 border border-gray-400 rounded-md w-60"> 
        <h4>Name: {data.name}</h4>
        <h4>Gender: {data.gender}</h4>
        <h4>Probability: {probability}</h4>
    </div>
  )
}

export default DataFetchServer