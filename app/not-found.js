import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="container page">
      <h1>Page not found</h1>
      <p className="lead">That address does not match any page on this site.</p>
      <Button href="/">Back to home</Button>
    </div>
  );
}
