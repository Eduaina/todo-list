import { useLocation, Link } from "react-router";

function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <section className="not-found-page">
      <h2>404: Not Found</h2>
      <p>No route matches {pathname}</p>
      <Link to="/todos">Go to Todos</Link>
    </section>
  );
}
export default NotFoundPage;