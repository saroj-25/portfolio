import { permanentRedirect, notFound } from "next/navigation";
import { cLabs } from "@/data/cLabs";

type Props = { params: Promise<{ lab: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return cLabs.map(({ slug }) => ({ lab: slug }));
}
export default async function Page({ params }: Props) {
  const { lab } = await params;
  const entry = cLabs.find((item) => item.slug === lab) ?? notFound();
  permanentRedirect("/notes/bca-102/unit-" + entry.unit + "/lab");
}
