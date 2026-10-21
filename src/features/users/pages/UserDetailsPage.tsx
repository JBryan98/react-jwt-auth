import { useLoaderData } from 'react-router-dom';
import { type User } from '../types/User';

const UserDetailsPage = () => {
  const user = useLoaderData<User>();
  return (
    <div>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  )
}

export default UserDetailsPage