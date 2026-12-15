import Link from "next/link";

const products = [
  { title: "Game Projects", id: 1, path: "/gameProjects" },
  { title: "Software Projects", id: 2, path: "/softwareProjects" },
  { title: "Resume", id: 3, path: "/resume" },
];

export default function HeaderList() {
  const listItems = products.map((product) => (
    <li key={product.id}>
      <Link className="" href={product.path}>
        {product.title}
      </Link>
    </li>
  ));

  return (
    <div className="flex">
      <nav aria-label="Global" className="">
        <ul className="flex">
          <li>
            <h1>
              <Link href="/">Sara Marques</Link>
            </h1>
          </li>
          {listItems}
        </ul>
      </nav>
    </div>
  );
}
