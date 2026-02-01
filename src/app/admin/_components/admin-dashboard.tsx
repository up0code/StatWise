import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const stats = [
    { title: "Total Users", value: "1,254" },
    { title: "Active Today", value: "342" },
    { title: "New This Week", value: "87" },
    { title: "Courses", value: "15" },
];

const recentActivity = [
    { user: "John Smith", action: "Completed Regression Course", time: "2 hours ago", status: "Success" },
    { user: "Maria Garcia", action: "Uploaded Dataset", time: "4 hours ago", status: "Success" },
    { user: "David Chen", action: "Created Statistical Analysis", time: "1 day ago", status: "Success" },
    { user: "Sarah Johnson", action: "Account Registration", time: "2 days ago", status: "Success" },
];

export default function AdminDashboard() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                {stats.map(stat => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>An overview of the latest activities on the platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead>Time</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentActivity.map((activity, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{activity.user}</TableCell>
                                    <TableCell>{activity.action}</TableCell>
                                    <TableCell className="text-muted-foreground">{activity.time}</TableCell>
                                    <TableCell>
                                        <Badge variant={activity.status === "Success" ? "default" : "destructive"} className="bg-green-500 hover:bg-green-600 text-white">
                                            {activity.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
