// import Link from "next/link";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// interface Offer {
//   id: string;
//   name: string;
//   reward: number;
//   submissions: number;
//   submissions_today: number;
//   unpaid_submissions: number;
//   icon: string;
//   isActive: boolean;
// }

// // async function getOffers(): Promise<Offer[]> {
// //   try {
// //     const response = await fetch(
// //       "https://offer.app20.in/offer/list-all-offers/"
// //     );
// //     if (!response.ok) {
// //       throw new Error("Failed to fetch offers");
// //     }
// //     return await response.json();
// //   } catch (error) {
// //     console.error("Error fetching offers:", error);
// //     return [];
// //   }
// // }


// async function getOffers(): Promise<Offer[]> {
//   try {
//     const response = await fetch(
//       "https://offer.app20.in/offer/list-all-offers/"
//     );
//     if (!response.ok) {
//       throw new Error("Failed to fetch offers");
//     }
//     const data = await response.json();
    
//     // Log entire response
//     // console.log("Full API Response:", data);
    
//     // Log submissions for each offer
//     // data.forEach((offer: Offer) => {
//     //   console.log(`\nSubmission details for ${offer.name} (ID: ${offer.id}):`, {
//     //     totalSubmissions: offer.submissions,
//     //     todaySubmissions: offer.submissions_today,
//     //     unpaidSubmissions: offer.unpaid_submissions,
//     //     isActive: offer.isActive
//     //   });
//     // });
//     console.log('hello world')

//     return data;
//   } catch (error) {
//     console.error("Error fetching offers:", error);
//     return [];
//   }
// }

// export default async function OffersPage() {
//   const offers = await getOffers();

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-6">Offers</h1>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {offers.map((offer) => (
//           <Link href={`/dashboard/offers/${offer.id}`} key={offer.id}>
//             <Card className="hover:shadow-lg transition-shadow">
//               <CardHeader>
//                 <CardTitle className="flex items-center space-x-2">
//                   <img
//                     src={offer.icon || "/placeholder.svg"}
//                     alt={offer.name}
//                     className="w-8 h-8 rounded"
//                   />
//                   <span>{offer.name}</span>
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p>Reward: {offer.reward}</p>
//                 <p>Submissions: {offer.submissions}</p>
//                 <p>Today&apos;s Submissions: {offer.submissions_today}</p>
//                 <p>Unpaid Submissions: {offer.unpaid_submissions}</p>
//                 <p>Status: {offer.isActive ? "Active" : "Inactive"}</p>
//               </CardContent>
//             </Card>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }


import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Define the Offer interface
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

// Set revalidation to 0 to disable caching and always fetch fresh data
export const revalidate = 0;

// Improved function to fetch offers with proper error handling and caching disabled
async function getOffers(): Promise<Offer[]> {
  try {
    // Use the same URL, but with cache control headers and proper error handling
    const response = await fetch(
      "https://offer.app20.in/offer/list-all-offers/",
      {
        cache: "no-store", // Disable caching
        next: { revalidate: 0 }, // Force revalidation on each request
        headers: {
          "Content-Type": "application/json",
          // Add any auth headers if needed
          // "Authorization": `Bearer ${process.env.API_TOKEN}`,
        },
      }
    );

    // Log the response status for debugging
    console.log("API Response status:", response.status);

    if (!response.ok) {
      throw new Error(`Failed to fetch offers: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Log the number of offers fetched for debugging
    console.log(`Successfully fetched ${data.length} offers`);
    
    return data;
  } catch (error) {
    // More detailed error logging
    console.error("Error fetching offers:", error);
    // You might want to add some monitoring or alerting here
    return [];
  }
}

export default async function OffersPage() {
  // Fetch offers with the improved function
  const offers = await getOffers();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Offers ({offers.length})</h1>
      {offers.length === 0 && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-yellow-700">No offers available at the moment. Please check back later.</p>
        </div>
      )}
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
                <p>
                  Status:{" "}
                  <span className={offer.isActive ? "text-green-600" : "text-red-600"}>
                    {offer.isActive ? "Active" : "Inactive"}
                  </span>
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
