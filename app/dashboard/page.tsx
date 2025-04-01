import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Offer {
  id: string;
  name: string;
  reward: number;
  submissions: number;
  submissions_today: number;
  unpaid_submissions: number;
  icon: string;
  isActive: boolean;
}

// async function getOffers(): Promise<Offer[]> {
//   try {
//     const response = await fetch(
//       "https://offer.app20.in/offer/list-all-offers/"
//     );
//     if (!response.ok) {
//       throw new Error("Failed to fetch offers");
//     }
//     return await response.json();
//   } catch (error) {
//     console.error("Error fetching offers:", error);
//     return [];
//   }
// }


async function getOffers(): Promise<Offer[]> {
  try {
    const response = await fetch(
      "https://offer.app20.in/offer/list-all-offers/"
    );
    if (!response.ok) {
      throw new Error("Failed to fetch offers");
    }
    const data = await response.json();
    
    // Log entire response
    // console.log("Full API Response:", data);
    
    // Log submissions for each offer
    // data.forEach((offer: Offer) => {
    //   console.log(`\nSubmission details for ${offer.name} (ID: ${offer.id}):`, {
    //     totalSubmissions: offer.submissions,
    //     todaySubmissions: offer.submissions_today,
    //     unpaidSubmissions: offer.unpaid_submissions,
    //     isActive: offer.isActive
    //   });
    // });
    // console.log('new offers added')

    return data;
  } catch (error) {
    console.error("Error fetching offers:", error);
    return [];
  }
}

export default async function OffersPage() {
  const offers = await getOffers();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Offers</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <Link href={`/dashboard/offers/${offer.id}`} key={offer.id}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <img
                    src={offer.icon || "/placeholder.svg"}
                    alt={offer.name}
                    className="w-8 h-8 rounded"
                  />
                  <span>{offer.name}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>Reward: {offer.reward}</p>
                <p>Submissions: {offer.submissions}</p>
                <p>Today&apos;s Submissions: {offer.submissions_today}</p>
                <p>Unpaid Submissions: {offer.unpaid_submissions}</p>
                <p>Status: {offer.isActive ? "Active" : "Inactive"}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}


