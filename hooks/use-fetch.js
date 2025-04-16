import { useState } from "react";
import { toast } from "sonner";


const useFetch=(cb)=>{
    const [data, setData] = useState(undefined);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  const fn=async (...args)=>{
    setLoading(true);
    setError(null);

    try {
        const response=await cb(...args);
        setData(response);
        setError(null);
        
    } catch (error) {
         setError(error);
         toast.error(error.message);
    }
    finally{
        setLoading(false);
    }

  }

  return {data,loading,error,fn,setData}
}

export default useFetch;




// This code defines a custom hook useFetch that simplifies handling API requests in React components. It accepts a callback function cb (which is usually an API call function) and manages the request's state (data, loading, and error). Inside the hook, the fn function is responsible for calling the provided cb function with any arguments (...args). The hook manages three states: data (stores the response data), loading (indicates whether the request is in progress), and error (stores any errors). Before making the request, it sets loading to true and error to null. After the request completes, it updates the data and loading states, or if an error occurs, it sets the error state and displays a toast message with the error. The hook returns an object containing the states and the fn function, allowing components to trigger the fetch and handle the results.