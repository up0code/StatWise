"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Eye, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAdminSearch } from "@/context/admin-search-context";

const initialSubmissions = [
    { id: 'S001', name: 'Alice Johnson', email: 'alice@example.com', inquiry: 'collaboration', received: '2024-07-29', status: 'Unread', message: 'Interested in collaborating on a research project regarding econometrics.' },
    { id: 'S002', name: 'Bob Williams', email: 'bob@example.com', inquiry: 'training', received: '2024-07-28', status: 'Read', message: 'Do you offer corporate training workshops on advanced statistical modeling?' },
    { id: 'S003', name: 'Charlie Brown', email: 'charlie@example.com', inquiry: 'general', received: '2024-07-27', status: 'Read', message: 'Just wanted to say this is a great resource! Thank you for creating it.' },
];

type SubmissionStatus = "Unread" | "Read";

const getStatusBadgeVariant = (status: SubmissionStatus) => {
    return status === 'Unread' ? "default" : "outline";
}

export default function Submissions() {
    const [submissions, setSubmissions] = useState(initialSubmissions);
    const [isViewOpen, setViewOpen] = useState(false);
    const [isDeleteOpen, setDeleteOpen] = useState(false);
    const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
    const { searchTerm } = useAdminSearch();

    const filteredSubmissions = useMemo(() => {
        if (!searchTerm) return submissions;
        return submissions.filter(sub =>
            sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            sub.inquiry.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, submissions]);

    const handleView = (submission: any) => {
        setSelectedSubmission(submission);
        setViewOpen(true);
        setSubmissions(submissions.map(s => s.id === submission.id ? { ...s, status: 'Read' as SubmissionStatus } : s));
    };

    const handleDelete = (submission: any) => {
        setSelectedSubmission(submission);
        setDeleteOpen(true);
    };

    const confirmDelete = () => {
        setSubmissions(submissions.filter(s => s.id !== selectedSubmission.id));
        setDeleteOpen(false);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Submissions</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Contact Form Messages</CardTitle>
                    <CardDescription>Messages received from the website contact form.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>From</TableHead>
                                <TableHead>Inquiry Type</TableHead>
                                <TableHead>Received</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredSubmissions.map((sub) => (
                                <TableRow key={sub.id} className={sub.status === 'Unread' ? 'font-bold' : ''}>
                                    <TableCell className="font-medium">{sub.name}<div className="text-sm text-muted-foreground font-normal">{sub.email}</div></TableCell>
                                    <TableCell className="font-normal">{sub.inquiry}</TableCell>
                                    <TableCell className="font-normal">{sub.received}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusBadgeVariant(sub.status as SubmissionStatus)}>{sub.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleView(sub)}><Eye className="mr-2 h-4 w-4" />View Message</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleDelete(sub)} className="text-red-600"><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Dialog open={isViewOpen} onOpenChange={setViewOpen}>
                <DialogContent className="sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>View Submission</DialogTitle>
                        <DialogDescription>
                          From: {selectedSubmission?.name} ({selectedSubmission?.email})
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                      <p><strong>Inquiry Type:</strong> {selectedSubmission?.inquiry}</p>
                      <div className="p-4 bg-muted rounded-md text-sm">
                        <p>{selectedSubmission?.message}</p>
                      </div>
                    </div>
                </DialogContent>
            </Dialog>

            <AlertDialog open={isDeleteOpen} onOpenChange={setDeleteOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete this submission. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
