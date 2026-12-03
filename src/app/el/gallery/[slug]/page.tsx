import Collection, { collectionMetadata } from "@/views/Collection";
import { collections } from "@/data/collections";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

export function generateMetadata(props: Props) {
  return collectionMetadata(props, "el");
}

export default function Page({ params }: Props) {
  return <Collection params={params} locale="el" />;
}
