import { Metadata } from "next";
import OfferSubmissionsClient from "./OfferSubmissionsClient";

type Props = {
  params: { id: string };
  searchParams?: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: `Offer ${params.id} Submissions`,
  };
}

export async function generateStaticParams(): Promise<
  { params: { id: string } }[]
> {
  try {
    const response = await fetch(
      "https://offer.app20.in/offer/list-all-offers/"
    );
    const offers = await response.json();
    return offers.map((offer: { id: string }) => ({
      params: { id: offer.id.toString() },
    }));
  } catch (error) {
    console.error("Error fetching offer IDs:", error);
    return [{ params: { id: "1" } }];
  }
}

export default async function OfferPage({
  params,
}: {
  params: { id: string };
}) {
  return <OfferSubmissionsClient id={params.id} />;
}
