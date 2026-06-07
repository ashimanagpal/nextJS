import {db} from '@/config/db';

const page = async() => {
  const [usersData] = await db.query('SELECT * FROM users');
  console.log(usersData);

  return (
    <div>
        <ul>
            {usersData.map((user) => (
                <li key={user.id}>{user.name} - {user.email}</li>
            ))}
        </ul>
    </div>
  )
}

export default page