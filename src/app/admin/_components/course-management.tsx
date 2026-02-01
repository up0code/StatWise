"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, BookPlus } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminSearch } from "@/context/admin-search-context";

const initialCourses = [
    { id: 'C001', title: 'Introduction to Applied Statistics', status: 'Published', enrolled: 1204, lastUpdated: '2024-07-20' },
    { id: 'C002', title: 'Regression Analysis in R', status: 'Published', enrolled: 856, lastUpdated: '2024-06-15' },
    { id: 'C003', title: 'Bayesian Statistics', status: 'Draft', enrolled: 0, lastUpdated: '2024-07-28' },
    { id: 'C004', title: 'Machine Learning for Statisticians', status: 'Archived', enrolled: 2300, lastUpdated: '2023-12-10' },
];

type CourseStatus = "Published" | "Draft" | "Archived";

const getStatusBadgeVariant = (status: CourseStatus) => {
    switch (status) {
        case 'Published': return "secondary";
        case 'Draft': return "outline";
        case 'Archived': return "destructive";
        default: return "default";
    }
}

export default function CourseManagement() {
    const [courses, setCourses] = useState(initialCourses);
    const [isEditOpen, setEditOpen] = useState(false);
    const [isDeleteOpen, setDeleteOpen] = useState(false);
    const [isUnpublishOpen, setUnpublishOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState<any>(null);
    const [courseTitle, setCourseTitle] = useState("");
    const [courseStatus, setCourseStatus] = useState<CourseStatus>("Draft");
    const { searchTerm } = useAdminSearch();

    const filteredCourses = useMemo(() => {
        if (!searchTerm) return courses;
        return courses.filter(course =>
            course.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, courses]);

    const handleCreate = () => {
        setSelectedCourse(null);
        setCourseTitle("");
        setCourseStatus("Draft");
        setEditOpen(true);
    };

    const handleEdit = (course: any) => {
        setSelectedCourse(course);
        setCourseTitle(course.title);
        setCourseStatus(course.status);
        setEditOpen(true);
    };

    const handleDelete = (course: any) => {
        setSelectedCourse(course);
        setDeleteOpen(true);
    };
    
    const handleUnpublish = (course: any) => {
        setSelectedCourse(course);
        setUnpublishOpen(true);
    }

    const confirmDelete = () => {
        setCourses(courses.filter(c => c.id !== selectedCourse.id));
        setDeleteOpen(false);
    };

    const confirmUnpublish = () => {
        setCourses(courses.map(c => c.id === selectedCourse.id ? { ...c, status: "Draft" } : c));
        setUnpublishOpen(false);
    };

    const handleSave = () => {
        const today = new Date().toISOString().slice(0, 10);
        if (selectedCourse) {
            setCourses(courses.map(c => c.id === selectedCourse.id ? { ...c, title: courseTitle, status: courseStatus, lastUpdated: today } : c));
        } else {
            setCourses([...courses, { id: `C${Date.now()}`, title: courseTitle, status: courseStatus, lastUpdated: today, enrolled: 0 }]);
        }
        setEditOpen(false);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Course Management</h1>
                <Button onClick={handleCreate}>
                    <BookPlus className="mr-2 h-4 w-4" />
                    Create New Course
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>All Courses</CardTitle>
                    <CardDescription>Manage your platform's courses.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Course Title</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Enrolled Users</TableHead>
                                <TableHead>Last Updated</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredCourses.map((course) => (
                                <TableRow key={course.id}>
                                    <TableCell className="font-medium">{course.title}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusBadgeVariant(course.status as CourseStatus)}>{course.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{course.enrolled.toLocaleString()}</TableCell>
                                    <TableCell>{course.lastUpdated}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleEdit(course)}>Edit Course</DropdownMenuItem>
                                                <DropdownMenuItem>View Analytics</DropdownMenuItem>
                                                {course.status === "Published" && <DropdownMenuItem onClick={() => handleUnpublish(course)}>Unpublish</DropdownMenuItem>}
                                                <DropdownMenuItem onClick={() => handleDelete(course)} className="text-red-600">Delete Course</DropdownMenuItem>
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
                        <DialogTitle>{selectedCourse ? 'Edit Course' : 'Create New Course'}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="course-title">Course Title</Label>
                            <Input id="course-title" value={courseTitle} onChange={e => setCourseTitle(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="course-status">Status</Label>
                            <Select value={courseStatus} onValueChange={(value: string) => setCourseStatus(value as CourseStatus)}>
                                <SelectTrigger id="course-status">
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Published">Published</SelectItem>
                                    <SelectItem value="Draft">Draft</SelectItem>
                                    <SelectItem value="Archived">Archived</SelectItem>
                                </SelectContent>
                            </Select>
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
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>This will permanently delete the course. This action cannot be undone.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete}>Yes, delete it</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            
            <AlertDialog open={isUnpublishOpen} onOpenChange={setUnpublishOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Unpublish Course?</AlertDialogTitle>
                        <AlertDialogDescription>This will make the course a draft and it won't be visible to users.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmUnpublish}>Unpublish</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

        </div>
    );
}
