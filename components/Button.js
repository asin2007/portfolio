import Link from "next/link";

// Reusable button. Renders a Next Link for internal paths, an <a> for external
// URLs and a <button> when no href is given.
export default function Button({
  children,
  href,
  variant = "primary",
  icon: Icon,
  type = "button",
  onClick,
  external = false,
  ...rest
}) {
  const className = `btn btn-${variant}`;
  const content = (
    <>
      {Icon ? <Icon size={18} aria-hidden="true" /> : null}
      <span>{children}</span>
    </>
  );

  if (href && !external && href.startsWith("/")) {
    return (
      <Link href={href} className={className} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
