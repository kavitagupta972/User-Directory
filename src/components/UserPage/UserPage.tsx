import UserList from '../UserList/UserList'
import useFetchHook from '../../utility/useFetchHook'
const UserPage = () => {


    const {loading, data, error} = useFetchHook('https://dummyjson.com/users');

    useEffect(()=>{
        console.log("user list ", data);
    }, []);
    return <>
        <h1>user page1</h1>    
        <UserList/>
    </>
}

export default UserPage;