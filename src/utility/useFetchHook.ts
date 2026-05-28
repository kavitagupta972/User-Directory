import {useState} from 'react';
const useFetchHook = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(()=>{
        fetchData();
    }, [url]);

    const fetchData = async ()=>{
        if(url.trim() == "") return;
        try{
        setLoading(true);
        const response = await fetch(url);
        const data = await response.json();
        setData(data);
        console.log(data);
        } catch(err) {
            setError(err.message);
        } finally{
            setLoading(false);
        }
    }


    return {
        loading,
        data,
        error
    }


}

export default useFetchHook;
