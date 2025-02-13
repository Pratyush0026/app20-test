"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Check, X, Eye } from "lucide-react";

// interface Submission {
//   id: number;
//   phone: string;
//   upi_id: string;
//   comment: string;
//   status: "pending" | "paid" | "rejected";
//   createdAt: string;
//   screenshot: string;
//   reason: string;
// }

// const ITEMS_PER_PAGE = 10;

// export default function OfferSubmissionsClient({ id }: { id: string }) {
//   const [submissions, setSubmissions] = useState<Submission[]>([]);

//   useEffect(() => {
//     const fetchSubmissions = async () => {
//       try {
//         const response = await fetch(
//           `https://offer.app20.in/offer/offer-submissions/?id=${id}`
//         );
//         const data = await response.json();
//         setSubmissions(data);
//       } catch (error) {
//         console.error("Error fetching submissions:", error);
//       }
//     };

//     fetchSubmissions();
//   }, [id]);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [mediaUrl, setMediaUrl] = useState<string | null>(null);
//   const [rejectionReason, setRejectionReason] = useState("");
//   const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
//   const [submissionToReject, setSubmissionToReject] = useState<number | null>(
//     null
//   );
//   const [selectedSubmissions, setSelectedSubmissions] = useState<number[]>([]);
//   const [statusFilter, setStatusFilter] = useState<
//     "all" | "pending" | "paid" | "rejected"
//   >("all");

//   const filteredSubmissions = submissions.filter(
//     (sub) => statusFilter === "all" || sub.status === statusFilter
//   );

//   const totalPages = Math.ceil(filteredSubmissions.length / ITEMS_PER_PAGE);
//   const paginatedSubmissions = filteredSubmissions.slice(
//     (currentPage - 1) * ITEMS_PER_PAGE,
//     currentPage * ITEMS_PER_PAGE
//   );

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [submissions, statusFilter]);

//   const updateSubmissionStatus = async (
//     submissionId: number | number[],
//     newStatus: "paid" | "rejected",
//     reason?: string
//   ) => {
//     try {
//       if (newStatus === "paid") {
//         const response = await fetch(
//           "https://offer.app20.in/offer/update-task-status/",
//           {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               task_id_list: Array.isArray(submissionId)
//                 ? submissionId
//                 : [submissionId],
//             }),
//           }
//         );

//         if (!response.ok) {
//           throw new Error("Failed to update status");
//         }
//       } else if (newStatus === "rejected") {
//         const response = await fetch(
//           "https://offer.app20.in/offer/reject-task/",
//           {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               task_id: submissionId,
//               reason: reason || "",
//             }),
//           }
//         );

//         if (!response.ok) {
//           throw new Error("Failed to reject task");
//         }
//       }

//       setSubmissions(
//         submissions.map((sub) =>
//           Array.isArray(submissionId)
//             ? submissionId.includes(sub.id)
//               ? { ...sub, status: newStatus }
//               : sub
//             : sub.id === submissionId
//             ? { ...sub, status: newStatus }
//             : sub
//         )
//       );

//       setSelectedSubmissions(
//         Array.isArray(submissionId)
//           ? selectedSubmissions.filter((id) => !submissionId.includes(id))
//           : selectedSubmissions.filter((id) => id !== submissionId)
//       );
//     } catch (error) {
//       console.error("Error updating submission status:", error);
//     }
//   };

//   const handleStatusChange = (
//     submissionId: number,
//     newStatus: "paid" | "rejected"
//   ) => {
//     if (newStatus === "rejected") {
//       setSubmissionToReject(submissionId);
//       setRejectionDialogOpen(true);
//     } else {
//       updateSubmissionStatus(submissionId, "paid");
//     }
//   };

//   const handleApproveSelected = () => {
//     if (selectedSubmissions.length > 0) {
//       updateSubmissionStatus(selectedSubmissions, "paid");
//     }
//   };

//   const handleRejectionConfirm = () => {
//     if (submissionToReject !== null) {
//       updateSubmissionStatus(submissionToReject, "rejected", rejectionReason);
//       setRejectionDialogOpen(false);
//       setRejectionReason("");
//       setSubmissionToReject(null);
//     }
//   };

//   const handleSelectSubmission = (submissionId: number) => {
//     setSelectedSubmissions((prev) =>
//       prev.includes(submissionId)
//         ? prev.filter((id) => id !== submissionId)
//         : [...prev, submissionId]
//     );
//   };

//   const isVideoFile = (url: string) => {
//     return /\.(mp4|webm|ogg)$/i.test(url);
//   };

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-6">Submissions for Offer {id}</h1>
//       <div className="flex justify-between items-center mb-4">
//         <Select
//           value={statusFilter}
//           onValueChange={(value: "all" | "pending" | "paid" | "rejected") =>
//             setStatusFilter(value)
//           }
//         >
//           <SelectTrigger className="w-[180px]">
//             <SelectValue placeholder="Filter by status" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="all">All</SelectItem>
//             <SelectItem value="pending">Pending</SelectItem>
//             <SelectItem value="paid">Paid</SelectItem>
//             <SelectItem value="rejected">Rejected</SelectItem>
//           </SelectContent>
//         </Select>
//         <Button
//           onClick={handleApproveSelected}
//           disabled={selectedSubmissions.length === 0}
//         >
//           Mark Selected as Paid ({selectedSubmissions.length})
//         </Button>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead className="w-[50px]">Select</TableHead>
//             <TableHead>ID</TableHead>
//             <TableHead>Phone</TableHead>
//             <TableHead>UPI ID</TableHead>
//             <TableHead>Comment</TableHead>
//             <TableHead>Status</TableHead>
//             <TableHead>Reason</TableHead>
//             <TableHead>Created At</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {paginatedSubmissions.map((submission) => (
//             <TableRow key={submission.id}>
//               <TableCell>
//                 <Checkbox
//                   checked={selectedSubmissions.includes(submission.id)}
//                   onCheckedChange={() => handleSelectSubmission(submission.id)}
//                   disabled={submission.status !== "pending"}
//                 />
//               </TableCell>
//               <TableCell>{submission.id}</TableCell>
//               <TableCell>{submission.phone}</TableCell>
//               <TableCell>{submission.upi_id}</TableCell>
//               <TableCell>{submission.comment}</TableCell>
//               <TableCell>{submission.status}</TableCell>
//               <TableCell>{submission.reason}</TableCell>
//               <TableCell>
//                 {new Date(submission.createdAt).toLocaleString()}
//               </TableCell>
//               <TableCell>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => setMediaUrl(submission.screenshot)}
//                 >
//                   <Eye className="h-4 w-4" />
//                 </Button>
//                 {submission.status === "pending" && (
//                   <>
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       onClick={() => handleStatusChange(submission.id, "paid")}
//                     >
//                       <Check className="h-4 w-4 text-green-500" />
//                     </Button>
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       onClick={() =>
//                         handleStatusChange(submission.id, "rejected")
//                       }
//                     >
//                       <X className="h-4 w-4 text-red-500" />
//                     </Button>
//                   </>
//                 )}
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//       <div className="flex justify-between items-center mt-4">
//         <Button
//           onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//           disabled={currentPage === 1}
//         >
//           Previous
//         </Button>
//         <span>
//           Page {currentPage} of {totalPages}
//         </span>
//         <Button
//           onClick={() =>
//             setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//           }
//           disabled={currentPage === totalPages}
//         >
//           Next
//         </Button>
//       </div>
//       <Dialog open={mediaUrl !== null} onOpenChange={() => setMediaUrl(null)}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Submission Media</DialogTitle>
//           </DialogHeader>
//           {mediaUrl &&
//             (isVideoFile(mediaUrl) ? (
//               <video controls className="w-full">
//                 <source src={mediaUrl} type="video/mp4" />
//                 Your browser does not support the video tag.
//               </video>
//             ) : (
//               <img src={mediaUrl} alt="Submission" className="w-full" />
//             ))}
//         </DialogContent>
//       </Dialog>

//       <Dialog open={rejectionDialogOpen} onOpenChange={setRejectionDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Reject Submission</DialogTitle>
//             <DialogDescription>
//               Please provide a reason for rejecting this submission.
//             </DialogDescription>
//           </DialogHeader>
//           <Input
//             value={rejectionReason}
//             onChange={(e) => setRejectionReason(e.target.value)}
//             placeholder="Reason for rejection"
//           />
//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => setRejectionDialogOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={handleRejectionConfirm}
//               disabled={!rejectionReason}
//             >
//               Confirm Rejection
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }


interface Submission {
  id: number;
  phone: string;
  upi_id: string;
  comment: string;
  status: "pending" | "paid" | "rejected";
  createdAt: string;
  screenshot: string;
  reason: string;
}

const ITEMS_PER_PAGE = 10;

export default function OfferSubmissionsClient({ id }: { id: string }) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const response = await fetch(
          `https://offer.app20.in/offer/offer-submissions/?id=${id}`
        );
        const data = await response.json();
        setSubmissions(data);
      } catch (error) {
        console.error("Error fetching submissions:", error);
      }
    };

    fetchSubmissions();
  }, [id]);

  const [currentPage, setCurrentPage] = useState(1);
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
  const [submissionToReject, setSubmissionToReject] = useState<number | null>(
    null
  );
  const [selectedSubmissions, setSelectedSubmissions] = useState<number[]>([]);
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "paid" | "rejected"
  >("all");

  const filteredSubmissions = submissions.filter(
    (sub) => statusFilter === "all" || sub.status === statusFilter
  );

  const totalPages = Math.ceil(filteredSubmissions.length / ITEMS_PER_PAGE);
  const paginatedSubmissions = filteredSubmissions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [submissions, statusFilter]);

  const updateSubmissionStatus = async (
    submissionId: number | number[],
    newStatus: "paid" | "rejected",
    reason?: string
  ) => {
    try {
      if (newStatus === "paid") {
        const response = await fetch(
          "https://offer.app20.in/offer/update-task-status/",
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              task_id_list: Array.isArray(submissionId)
                ? submissionId
                : [submissionId],
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update status");
        }
      } else if (newStatus === "rejected") {
        const response = await fetch(
          "https://offer.app20.in/offer/reject-task/",
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              task_id: submissionId,
              reason: reason || "",
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to reject task");
        }
      }

      setSubmissions(
        submissions.map((sub) =>
          Array.isArray(submissionId)
            ? submissionId.includes(sub.id)
              ? { ...sub, status: newStatus }
              : sub
            : sub.id === submissionId
            ? { ...sub, status: newStatus }
            : sub
        )
      );

      setSelectedSubmissions(
        Array.isArray(submissionId)
          ? selectedSubmissions.filter((id) => !submissionId.includes(id))
          : selectedSubmissions.filter((id) => id !== submissionId)
      );
    } catch (error) {
      console.error("Error updating submission status:", error);
    }
  };

  const handleStatusChange = (
    submissionId: number,
    newStatus: "paid" | "rejected"
  ) => {
    if (newStatus === "rejected") {
      setSubmissionToReject(submissionId);
      setRejectionDialogOpen(true);
    } else {
      updateSubmissionStatus(submissionId, "paid");
    }
  };

  const handleApproveSelected = () => {
    if (selectedSubmissions.length > 0) {
      updateSubmissionStatus(selectedSubmissions, "paid");
    }
  };

  const handleRejectionConfirm = () => {
    if (submissionToReject !== null) {
      updateSubmissionStatus(submissionToReject, "rejected", rejectionReason);
      setRejectionDialogOpen(false);
      setRejectionReason("");
      setSubmissionToReject(null);
    }
  };

  const handleSelectSubmission = (submissionId: number) => {
    setSelectedSubmissions((prev) =>
      prev.includes(submissionId)
        ? prev.filter((id) => id !== submissionId)
        : [...prev, submissionId]
    );
  };

  // New function to handle select all functionality
  const handleSelectAll = () => {
    const pendingSubmissions = paginatedSubmissions
      .filter((sub) => sub.status === "pending")
      .map((sub) => sub.id);

    setSelectedSubmissions((prev) =>
      prev.length === pendingSubmissions.length ? [] : pendingSubmissions
    );
  };

  // New function to handle CSV download
  const handleDownloadCSV = () => {
    const selectedData = submissions.filter((sub) =>
      selectedSubmissions.includes(sub.id)
    );

    if (selectedData.length === 0) return;

    const headers = [
      "ID",
      "Phone",
      "UPI ID",
      "Comment",
      "Status",
      "Reason",
      "Created At",
    ];
    const csvData = selectedData.map((sub) => [
      sub.id,
      sub.phone,
      sub.upi_id,
      sub.comment,
      sub.status,
      sub.reason,
      new Date(sub.createdAt).toLocaleString(),
    ]);

    const csvContent =
      headers.join(",") +
      "\n" +
      csvData.map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `submissions_${id}_${new Date().getTime()}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isVideoFile = (url: string) => {
    return /\.(mp4|webm|ogg)$/i.test(url);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Submissions for Offer {id}</h1>
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-4 items-center">
          <Select
            value={statusFilter}
            onValueChange={(value: "all" | "pending" | "paid" | "rejected") =>
              setStatusFilter(value)
            }
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleSelectAll}>
            {selectedSubmissions.length === paginatedSubmissions.filter(sub => sub.status === "pending").length
              ? "Deselect All"
              : "Select All"}
          </Button>
          <Button onClick={handleDownloadCSV} disabled={selectedSubmissions.length === 0}>
            Download Selected
          </Button>
        </div>
        <Button
          onClick={handleApproveSelected}
          disabled={selectedSubmissions.length === 0}
        >
          Mark Selected as Paid ({selectedSubmissions.length})
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">Select</TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>UPI ID</TableHead>
            <TableHead>Comment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Reason</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedSubmissions.map((submission) => (
            <TableRow key={submission.id}>
              <TableCell>
                <Checkbox
                  checked={selectedSubmissions.includes(submission.id)}
                  onCheckedChange={() => handleSelectSubmission(submission.id)}
                  disabled={submission.status !== "pending"}
                />
              </TableCell>
              <TableCell>{submission.id}</TableCell>
              <TableCell>{submission.phone}</TableCell>
              <TableCell>{submission.upi_id}</TableCell>
              <TableCell>{submission.comment}</TableCell>
              <TableCell>{submission.status}</TableCell>
              <TableCell>{submission.reason}</TableCell>
              <TableCell>
                {new Date(submission.createdAt).toLocaleString()}
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMediaUrl(submission.screenshot)}
                >
                  <Eye className="h-4 w-4" />
                </Button>
                {submission.status === "pending" && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleStatusChange(submission.id, "paid")}
                    >
                      <Check className="h-4 w-4 text-green-500" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        handleStatusChange(submission.id, "rejected")
                      }
                    >
                      <X className="h-4 w-4 text-red-500" />
                    </Button>
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex justify-between items-center mt-4">
        <Button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </Button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <Button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>
      <Dialog open={mediaUrl !== null} onOpenChange={() => setMediaUrl(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submission Media</DialogTitle>
          </DialogHeader>
          {mediaUrl &&
            (isVideoFile(mediaUrl) ? (
              <video controls className="w-full">
                <source src={mediaUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <img src={mediaUrl} alt="Submission" className="w-full" />
            ))}
        </DialogContent>
      </Dialog>

      <Dialog open={rejectionDialogOpen} onOpenChange={setRejectionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Submission</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this submission.
            </DialogDescription>
          </DialogHeader>
          <Input
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Reason for rejection"
          />
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRejectionDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleRejectionConfirm}
              disabled={!rejectionReason}
            >
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}