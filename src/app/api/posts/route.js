export async function GET() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    next: { revalidate: 3600 } // mirip getStaticProps
  });

  const data = await res.json();
  return Response.json(data);
}
