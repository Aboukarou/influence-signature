import type { Metadata } from "next";
import PublicProfileClient from "./PublicProfileClient";

type Props = {
  params: Promise<{
    username: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { username } = await params;

  return {
    title: `@${username} | Influence Signature`,
    description:
      "Profil premium Influence Signature — visibilité, influence et résultats.",
    openGraph: {
      title: `@${username} | Influence Signature`,
      description:
        "Profil premium Influence Signature — visibilité, influence et résultats.",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `@${username} | Influence Signature`,
      description:
        "Profil premium Influence Signature — visibilité, influence et résultats.",
      images: ["/og-image.png"],
    },
  };
}

export default async function PublicProfilePage({
  params,
}: Props) {
  const { username } = await params;

  return <PublicProfileClient username={username} />;
}