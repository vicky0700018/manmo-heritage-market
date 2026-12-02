import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/data/seo";

const P: Record<string, { t: string; d: string }> = {
  privacy: { t: "Privacy Policy", d: "This demo website stores cart, wishlist and form data only in your own browser (localStorage). No data is sent to any server." },
  terms: { t: "Terms & Conditions", d: "This is a demonstration website. Products, prices and orders shown are sample content and do not form a real contract of sale." },
  refund: { t: "Refund Policy", d: "Demo policy: refunds and replacements for damaged items would be handled on request. Final terms to be provided by the business." },
  shipping: { t: "Shipping Policy", d: "Demo policy: free shipping on orders above ₹999, otherwise a flat ₹60. Final terms to be provided by the business." },
};

export const Route = createFileRoute("/policy/$slug")({
  head: ({ params }) => seo(P[params.slug]?.t ?? "Policy", P[params.slug]?.d ?? "Policy page"),
  component: Policy,
});

function Policy() {
  const { slug } = Route.useParams();
  const p = P[slug];
  return (
    <section className="container-x max-w-3xl py-20">
      <h1 className="text-4xl">{p?.t ?? "Page not found"}</h1>
      <p className="mt-6 leading-relaxed text-muted-foreground">{p?.d ?? "This policy does not exist."}</p>
      <Link to="/" className="btn btn-primary mt-8">Back home</Link>
    </section>
  );
}
