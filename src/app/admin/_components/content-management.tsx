"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, FilePlus2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAdminSearch } from "@/context/admin-search-context";

const initialContentPages = [
    { id: 'hero', title: 'Hero Section', lastModified: '2024-07-28' },
    { id: 'what-is', title: 'What is Applied Statistics?', lastModified: '2024-07-27' },
    { id: 'applications', title: 'Application Areas', lastModified: '2024-07-27' },
    { id: 'process', title: 'The Statistical Process', lastModified: '2024-07-26' },
    { id: 'faq', title: 'FAQ Section', lastModified: '2024-07-25' },
];

export default function ContentManagement() {
    const [pages, setPages] = useState(initialContentPages);
    const [isEditOpen, setEditOpen] = useState(false);
    const [isDeleteOpen, setDeleteOpen] = useState(false);
    const [selectedPage, setSelectedPage] = useState<any>(null);
    const [pageTitle, setPageTitle] = useState("");
    const [pageContent, setPageContent] = useState("");
    const { searchTerm } = useAdminSearch();

    const filteredPages = useMemo(() => {
        if (!searchTerm) return pages;
        return pages.filter(page =>
            page.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, pages]);

    const handleCreate = () => {
        setSelectedPage(null);
        setPageTitle("");
        setPageContent("");
        setEditOpen(true);
    };

    const handleEdit = (page: any) => {
        setSelectedPage(page);
        setPageTitle(page.title);
        setPageContent(`Content for ${page.title} goes here.`);
        setEditOpen(true);
    };

    const handleDelete = (page: any) => {
        setSelectedPage(page);
        setDeleteOpen(true);
    };

    const confirmDelete = () => {
        setPages(pages.filter(p => p.id !== selectedPage.id));
        setDeleteOpen(false);
    };

    const handleSave = () => {
        const today = new Date().toISOString().slice(0, 10);
        if (selectedPage) {
            setPages(pages.map(p => p.id === selectedPage.id ? { ...p, title: pageTitle, lastModified: today } : p));
        } else {
            setPages([...pages, { id: `${Date.now()}`, title: pageTitle, lastModified: today }]);
        }
        setEditOpen(false);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Content Management</h1>
                <Button onClick={handleCreate}>
                    <FilePlus2 className="mr-2 h-4 w-4" />
                    Create New Page
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Website Pages & Sections</CardTitle>
                    <CardDescription>Edit the content of your website's pages and sections.</CardDescription>
                </CardHeader>
                <CardContent>
                   <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Page/Section Title</TableHead>
                                <TableHead>Last Modified</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredPages.map((page) => (
                                <TableRow key={page.id}>
                                    <TableCell className="font-medium">{page.title}</TableCell>
                                    <TableCell>{page.lastModified}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleEdit(page)}>Edit</DropdownMenuItem>
                                                <DropdownMenuItem>View History</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleDelete(page)} className="text-red-600">Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Dialog open={isEditOpen} onOpenChange={setEditOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{selectedPage ? 'Edit Page' : 'Create New Page'}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="page-title">Page Title</Label>
                            <Input id="page-title" value={pageTitle} onChange={e => setPageTitle(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="page-content">Content</Label>
                            <Textarea id="page-content" value={pageContent} onChange={e => setPageContent(e.target.value)} rows={10} />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
                        <Button onClick={handleSave}>Save</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <AlertDialog open={isDeleteOpen} onOpenChange={setDeleteOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete the page. This action cannot be undone.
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
