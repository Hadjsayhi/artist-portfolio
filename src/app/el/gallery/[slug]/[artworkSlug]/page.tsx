import Artwork, { artworkMetadata } from "@/views/Artwork";
import { artworks } from "@/data/artworks";

type Props = { params: Promise<{ slug: string; artworkSlug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return artworks.map(({ collectionSlug, slug }) => ({ slug: collectionSlug, artworkSlug: slug }));
}

export function generateMetadata(props: Props) {
  return artworkMetadata(props, "el");
}

export default function Page({ params }: Props) {
  return <Artwork params={params} locale="el" />;
}
