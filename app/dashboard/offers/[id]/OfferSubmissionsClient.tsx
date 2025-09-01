"use client";

import { useState, useEffect, useRef } from "react";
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
import { Check, X, Eye, Loader2 } from "lucide-react";
import Image from "next/image";

interface Submission {
  id: number;
  phone: string;
  upi_id: string;
  comment: string;
  status: "pending" | "paid" | "rejected";
  createdAt: string;
  screenshot: string;
  rep: boolean;
  reason: string;
}

interface ApiResponse {
  data: Submission[];
  total_pages: number;
  current_page: string;
  total_items: number;
  has_next: boolean;
  has_previous: boolean;
}

const ITEMS_PER_PAGE = 50;

export default function OfferSubmissionsClient({ id }: { id: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  // const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingSubmissions, setLoadingSubmissions] = useState<Set<number>>(new Set());
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [rejectionOptions] = useState([
    "Wrong App",
    "No content posted",
    "Low rating",
    "Incorrect content posted",
    "Cropped Screenshot"
  ]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
  const [submissionToReject, setSubmissionToReject] = useState<number | null>(
    null
  );
  const [selectedSubmissions, setSelectedSubmissions] = useState<number[]>([]);
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "paid" | "rejected"
  >("all");

  useEffect(() => {
    const fetchSubmissions = async () => {
      setIsLoading(true);
      try {
        const statusParam = statusFilter !== "all" ? `&status=${statusFilter}` : "";
        const url = `https://offer.app20.in/offer/offer-submissions/?id=${id}&page=${currentPage}&limit=${ITEMS_PER_PAGE}${statusParam}`;

        console.log("Fetching submissions with URL:", url);

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const responseData: ApiResponse = await response.json();
        console.log("API Response:", responseData);

        // Extract the data and pagination info
        if (responseData && responseData.data && Array.isArray(responseData.data)) {
          setSubmissions(responseData.data);
          setTotalPages(responseData.total_pages);
          // setTotalItems(responseData.total_items);
        } else {
          console.error("Unexpected data format:", responseData);
          setSubmissions([]);
        }
      } catch (error) {
        console.error("Error fetching submissions:", error);
        setSubmissions([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSubmissions();
  }, [id, currentPage, statusFilter]);

  useEffect(() => {
    // Reset to page 1 when filter changes
    setCurrentPage(1);
  }, [statusFilter]);

  const updateSubmissionStatus = async (
    submissionId: number | number[],
    newStatus: "paid" | "rejected",
    reason?: string
  ) => {
    try {
      // Add loading state for single submission
      if (typeof submissionId === 'number') {
        setLoadingSubmissions(prev => new Set(prev).add(submissionId));
      }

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

      // Refresh data after updating status
      const statusParam = statusFilter !== "all" ? `&status=${statusFilter}` : "";
      const refreshUrl = `https://offer.app20.in/offer/offer-submissions/?id=${id}&page=${currentPage}&limit=${ITEMS_PER_PAGE}${statusParam}`;
      const refreshResponse = await fetch(refreshUrl);
      if (refreshResponse.ok) {
        const refreshData: ApiResponse = await refreshResponse.json();
        if (refreshData && refreshData.data) {
          setSubmissions(refreshData.data);
        }
      }

      // Clear selected submissions that were updated
      setSelectedSubmissions(
        Array.isArray(submissionId)
          ? selectedSubmissions.filter((id) => !submissionId.includes(id))
          : selectedSubmissions.filter((id) => id !== submissionId)
      );

      // Show success message
      // alert(`Successfully ${newStatus === "paid" ? "approved" : "rejected"} submission(s)`);
    } catch (error) {
      console.error("Error updating submission status:", error);
      alert(`Failed to ${newStatus === "paid" ? "approve" : "reject"} submission(s)`);
    } finally {
      // Remove loading state
      if (typeof submissionId === 'number') {
        setLoadingSubmissions(prev => {
          const newSet = new Set(prev);
          newSet.delete(submissionId);
          return newSet;
        });
      }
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
      setShowDropdown(false);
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

  const handleSelectAll = () => {
    const pendingSubmissions = submissions
      .filter((sub) => sub.status === "pending")
      .map((sub) => sub.id);

    setSelectedSubmissions((prev) =>
      prev.length === pendingSubmissions.length ? [] : pendingSubmissions
    );
  };

  const handleDownloadCSV = async () => {
    if (selectedSubmissions.length === 0) return;

    try {
      // Use the submissions we already have from the current page
      const selectedData = submissions.filter((sub) =>
        selectedSubmissions.includes(sub.id)
      );

      // If we're missing some selected submissions (they might be on other pages),
      // we'll need to fetch them
      const missingIds = selectedSubmissions.filter(
        id => !selectedData.some(sub => sub.id === id)
      );

      let completeData = [...selectedData];

      // If we have missing IDs, fetch all pages that might contain them
      if (missingIds.length > 0) {
        // Simple approach: just get all submissions in one go if possible
        // This might not be efficient for very large datasets
        try {
          const allDataUrl = `https://offer.app20.in/offer/offer-submissions/?id=${id}&limit=1000`;
          const response = await fetch(allDataUrl);

          if (response.ok) {
            const allData: ApiResponse = await response.json();
            if (allData && allData.data) {
              const missingSubmissions = allData.data.filter(sub =>
                missingIds.includes(sub.id)
              );
              completeData = [...completeData, ...missingSubmissions];
            }
          }
        } catch (err) {
          console.error("Error fetching additional submissions for CSV:", err);
        }
      }

      // Format and download CSV
      const headers = [
        "ID",
        "Phone",
        "UPI ID",
        // "Comment",
        "rep",
        "Status",
        "Reason",
        "Created At",
      ];

      const csvData = completeData.map((sub) => [
        sub.id,
        sub.phone,
        sub.upi_id,
        // sub.comment,
        sub.rep,
        sub.status,
        sub.reason,
        new Date(sub.createdAt).toLocaleString(),
      ]);

      const csvContent =
        headers.join(",") + "\n" + csvData.map((row) =>
          // Properly escape CSV values
          row.map(value =>
            typeof value === 'string'
              ? `"${value.replace(/"/g, '""')}"`
              : value
          ).join(",")
        ).join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `submissions_${id}_${new Date().getTime()}.csv`
      );
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error generating CSV:", error);
      alert("There was an error generating the CSV file.");
    }
  };

  const isVideoFile = (url: string) => {
    return /\.(mp4|webm|ogg)$/i.test(url);
  };

  // Fixed pagination logic
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is less than or equal to maxVisiblePages
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // Calculate start and end of visible range
      // Calculate start and end of visible range
      let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      // Adjust if we're at the end
      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }

      // Add pages to the array
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
    }

    return pageNumbers;
  };

  const renderPagination = () => {
    const pageNumbers = getPageNumbers();
    const showFirstPage = pageNumbers[0] > 1;
    const showLastPage = pageNumbers[pageNumbers.length - 1] < totalPages;
    const showFirstEllipsis = pageNumbers[0] > 2;
    const showLastEllipsis = pageNumbers[pageNumbers.length - 1] < totalPages - 1;

    return (
      <div className="flex items-center gap-2">
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex gap-1">
          {/* First page */}
          {showFirstPage && (
            <>
              <Button
                variant={1 === currentPage ? "default" : "outline"}
                size="sm"
                className="w-8 h-8 p-0"
                onClick={() => setCurrentPage(1)}
              >
                1
              </Button>
              {showFirstEllipsis && (
                <span className="flex items-center px-1">...</span>
              )}
            </>
          )}

          {/* Page numbers */}
          {pageNumbers.map((pageNum) => (
            <Button
              key={pageNum}
              variant={pageNum === currentPage ? "default" : "outline"}
              size="sm"
              className="w-8 h-8 p-0"
              onClick={() => setCurrentPage(pageNum)}
            >
              {pageNum}
            </Button>
          ))}

          {/* Last page */}
          {showLastPage && (
            <>
              {showLastEllipsis && (
                <span className="flex items-center px-1">...</span>
              )}
              <Button
                variant={totalPages === currentPage ? "default" : "outline"}
                size="sm"
                className="w-8 h-8 p-0"
                onClick={() => setCurrentPage(totalPages)}
              >
                {totalPages}
              </Button>
            </>
          )}
        </div>
      </div>
    );
  };
  const filteredOptions = rejectionOptions.filter(option =>
    option.toLowerCase().includes(rejectionReason.toLowerCase()) &&
    option.toLowerCase() !== rejectionReason.toLowerCase()
  );

  const handleOptionSelect = (option: string) => {
    setRejectionReason(option);
    setShowDropdown(false);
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
            {selectedSubmissions.length ===
              submissions.filter((sub) => sub.status === "pending").length
              ? "Deselect All"
              : "Select All"}
          </Button>
          <Button
            onClick={handleDownloadCSV}
            disabled={selectedSubmissions.length === 0}
          >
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

      {isLoading ? (
        <div className="flex justify-center items-center h-40">
          <p>Loading submissions...</p>
        </div>
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">Select</TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>UPI ID</TableHead>
                {/* <TableHead>Comment</TableHead> */}
                <TableHead>Rep</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {submissions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-4">
                    No submissions found
                  </TableCell>
                </TableRow>
              ) : (
                submissions.map((submission) => (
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
                    {/* <TableCell>{submission.comment}</TableCell> */}
                    {/* <TableCell>{submission.rep}</TableCell> */}
                    <TableCell>{submission.rep.toString()}</TableCell>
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
                          {loadingSubmissions.has(submission.id) ? (
                            <Button
                              variant="ghost"
                              size="icon"
                              disabled
                            >
                              <Loader2 className="h-4 w-4 animate-spin" />
                            </Button>
                          ) : (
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
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          <div className="flex justify-between items-center mt-4">
            <Button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1 || isLoading}
            >
              Previous
            </Button>
            {renderPagination()}
            <Button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages || isLoading}
            >
              Next
            </Button>
          </div>
        </>
      )}

      <Dialog open={mediaUrl !== null} onOpenChange={() => setMediaUrl(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submission Media</DialogTitle>
          </DialogHeader>
          {mediaUrl && (
            isVideoFile(mediaUrl) ? (
              <div className="w-full flex flex-col items-center">
                <video
                  ref={videoRef}
                  controls
                  className="max-w-full max-h-[80vh] object-contain mx-auto"
                >
                  <source src={mediaUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Video Controls */}
                <div className="flex justify-center gap-4 mt-2">
                  <button onClick={() => videoRef.current?.play()}>▶ Play</button>
                  <button onClick={() => videoRef.current?.pause()}>⏸ Pause</button>
                  <button onClick={() => (videoRef.current!.playbackRate = 1)}>1x</button>
                  <button onClick={() => (videoRef.current!.playbackRate = 1.5)}>1.5x</button>
                  <button onClick={() => (videoRef.current!.playbackRate = 2)}>2x</button>
                </div>
              </div>
            ) : (
              <div className="flex justify-center">
                <Image
                  src={mediaUrl}
                  alt="Submission"
                  width={800}
                  height={600}
                  className="max-w-full max-h-[80vh] object-contain mx-auto"
                />
              </div>
            )
          )}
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
          <div className="relative">
            <Input
              value={rejectionReason}
              onChange={(e) => {
                setRejectionReason(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => {
                setTimeout(() => setShowDropdown(false), 200);
              }}
              placeholder="Type reason or select from suggestions..."
            />

            {showDropdown && filteredOptions.length > 0 && (
              <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-48 overflow-auto">
                {filteredOptions.map((option, index) => (
                  <div
                    key={index}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-50 last:border-b-0 text-sm"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleOptionSelect(option);
                    }}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setRejectionDialogOpen(false);
                setRejectionReason("");
                setShowDropdown(false);
              }}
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