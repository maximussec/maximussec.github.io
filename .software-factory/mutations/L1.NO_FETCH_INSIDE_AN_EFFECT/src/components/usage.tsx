export function Usage({ id }: { id: string }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(`/api/usage/${id}`)
      .then((r) => r.json())
      .then(setData);
  }, [id]);
  return <pre>{JSON.stringify(data)}</pre>;
}
