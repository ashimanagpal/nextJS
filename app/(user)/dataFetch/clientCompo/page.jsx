
"use client"

import { useSearchParams } from "next/navigation";
import { use, useEffect, useState } from "react";

const DataFetchServer =  () => {
    const [data, setData] = useState(null);
    const [probability, setProbability] = useState(null);


    const searchParam = useSearchParams();
    //here i can use use() hook to fetch data and wait for the response before rendering the component
    const userName = searchParam?.get('name')?.trim();

    if (!userName) {    
        return (
            <h4 className="p-2 m-2 bg-gray-100 border border-gray-400 rounded-md w-60">
                Please provide a name in the search params.
            </h4>
        );
    }

    useEffect(() => {
        const getUserGender = async () => {
            const res = await fetch(`https://api.genderize.io/?name=${userName}`);
            const data = await res?.json();
            const probability = (data?.probability * 100).toFixed(2) + '%';
            console.log(data);
            setData(data);
            setProbability(probability);
        }
        getUserGender();
    }, [userName]);

  return (
    <div className="p-2 m-2 bg-gray-100 border border-gray-400 rounded-md w-60"> 
        <h4>Name: {data?.name}</h4>
        <h4>Gender: {data?.gender}</h4>
        <h4>Probability: {probability}</h4>
    </div>
  )
}

export default DataFetchServer