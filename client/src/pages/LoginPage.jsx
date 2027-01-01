import { useQuery } from '@tanstack/react-query';
import { http } from '../api/http.js';

async function getServerStatus() {
  const res = await http.get('/test');
  return res.data.message;
}

export default function LoginPage() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['server-status'],
    queryFn: getServerStatus,
  });

  return (
    <main>
      <h1>Login</h1>
      {isPending && <p>Checking server...</p>}
      {isError && <p>Server is not reachable</p>}
      {data && <p>{data}</p>}
    </main>
  );
}