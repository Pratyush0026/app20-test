// import { Metadata } from "next";
// import OfferSubmissionsClient from "./OfferSubmissionsClient";

// type Props = {
//   params: { id: string };
//   searchParams?: { [key: string]: string | string[] | undefined };
// };

// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   return {
//     title: `Offer ${params.id} Submissions`,
//   };
// }

// export async function generateStaticParams(): Promise<
//   { params: { id: string } }[]
// > {
//   try {
//     const response = await fetch(
//       "https://offer.app20.in/offer/list-all-offers/"
//     );
//     const offers = await response.json();
//     return offers.map((offer: { id: string }) => ({
//       params: { id: offer.id.toString() },
//     }));
//   } catch (error) {
//     console.error("Error fetching offer IDs:", error);
//     return [{ params: { id: "1" } }];
//   }
// }

// export default async function OfferPage({
//   params,
// }: {
//   params: { id: string };
// }) {
//   return <OfferSubmissionsClient id={params.id} />;
// }

// import OfferSubmissionsClient from "./OfferSubmissionsClient";

// export async function generateMetadata({ params }) {
//   return {
//     title: `Offer ${params.id} Submissions`,
//   };
// }

// export default function Page({ params }) {
//   return <OfferSubmissionsClient id={params.id} />;
// }
// new offer added 4


import OfferSubmissionsClient from "./OfferSubmissionsClient";

export async function generateMetadata({ params }) {
  return {
    title: `Offer ${params.id} Submissions`,
  };
}

export async function generateStaticParams() {
  try {
    const response = await fetch(
      "https://offer.app20.in/offer/list-all-offers/"
    );
    const offers = await response.json();
    return offers.map((offer) => ({
      id: offer.id.toString(),
    }));
  } catch (error) {
    console.error("Error fetching offer IDs:", error);
    return [{ id: "1" }];
  }
}

export default function Page({ params }) {
  return <OfferSubmissionsClient id={params.id} />;
}