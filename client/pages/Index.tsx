import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  TrendingUp,
  Clock,
  AlertTriangle,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  Star,
  Home,
  QrCode,
  BarChart3,
  UserPlus,
  Settings,
  Grab,
  Eye,
  CrownIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface WaitlistEntry {
  id: number;
  position: number;
  childName: string;
  parentName: string;
  parentContact: string;
  ageGroup: string;
  priority: "High" | "Standard" | "Low";
  status: "Active" | "Contacted" | "Pending" | "Enrolled";
  appliedDate: string;
  estimatedEnrollment: string;
}

const waitlistData: WaitlistEntry[] = [
  {
    id: 1,
    position: 1,
    childName: "Emma Johnson",
    parentName: "Sarah Johnson",
    parentContact: "sarah.johnson@email.com • (555) 123-4567",
    ageGroup: "Infant",
    priority: "High",
    status: "Active",
    appliedDate: "2024-01-15",
    estimatedEnrollment: "2024-03-01",
  },
  {
    id: 2,
    position: 2,
    childName: "Lucas Chen",
    parentName: "Michael Chen",
    parentContact: "m.chen@email.com • (555) 234-5678",
    ageGroup: "Toddler",
    priority: "Standard",
    status: "Contacted",
    appliedDate: "2024-01-20",
    estimatedEnrollment: "2024-04-01",
  },
  {
    id: 3,
    position: 3,
    childName: "Sophia Rodriguez",
    parentName: "Maria Rodriguez",
    parentContact: "maria.rodriguez@email.com • (555) 345-6789",
    ageGroup: "Preschool",
    priority: "Standard",
    status: "Active",
    appliedDate: "2024-01-22",
    estimatedEnrollment: "2024-05-01",
  },
  {
    id: 4,
    position: 4,
    childName: "Oliver Williams",
    parentName: "James Williams",
    parentContact: "j.williams@email.com • (555) 456-7890",
    ageGroup: "Pre-K",
    priority: "Standard",
    status: "Active",
    appliedDate: "2024-01-25",
    estimatedEnrollment: "2024-06-01",
  },
];

const navigation = [
  { name: "Overview", icon: Home, current: true },
  { name: "QR Codes", icon: QrCode, current: false },
  { name: "Analytics", icon: BarChart3, current: false },
  { name: "Waitlist", icon: UserPlus, current: false },
  { name: "Classrooms", icon: Users, current: false },
  { name: "Team Access", icon: Grab, current: false },
  { name: "Settings", icon: Settings, current: false },
];

export default function Index() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    childName: "",
    parentName: "",
    email: "",
    phone: "",
    childAge: "",
    preferredStartDate: "",
    additionalNotes: "",
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-destructive text-destructive-foreground";
      case "Standard":
        return "bg-info text-info-foreground";
      case "Low":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-success text-success-foreground";
      case "Contacted":
        return "bg-warning text-warning-foreground";
      case "Pending":
        return "bg-muted text-muted-foreground";
      case "Enrolled":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsDialogOpen(false);
    setFormData({
      childName: "",
      parentName: "",
      email: "",
      phone: "",
      childAge: "",
      preferredStartDate: "",
      additionalNotes: "",
    });
  };

  const filteredData = waitlistData.filter(
    (entry) =>
      entry.childName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.parentName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-3 overflow-y-auto bg-sidebar px-6 pb-4">
          <div className="pt-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Users className="h-5 w-5 text-background" />
                </div>
                <div>
                  <h1 className="text-sm font-semibold text-sidebar-foreground">
                    KidsQueue
                  </h1>
                  <p className="text-xs text-sidebar-foreground/70">
                    Admin Dashboard
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-3 ml-0.5">
                Welcome, <span className="font-bold">Test Admin</span>
              </p>
            </div>
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-4">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <a
                        href="#"
                        className={cn(
                          item.current
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent",
                          "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-medium",
                        )}
                      >
                        <item.icon
                          className={cn(
                            item.current
                              ? "text-sidebar-accent-foreground"
                              : "text-sidebar-foreground/70 group-hover:text-sidebar-accent-foreground",
                            "h-6 w-6 shrink-0",
                          )}
                          aria-hidden="true"
                        />
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="mt-auto">
                <div className="bg-sidebar-accent/50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-sidebar-foreground">
                    MY CENTER (1)
                  </h3>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-sidebar-foreground/70">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                      Bright Start Academy at Falls Point
                    </div>
                    <button className="text-xs text-black hover:text-primary/80 transition duration-200 flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      View Center Page
                    </button>
                  </div>
                </div>
              </li>
              <li className="mt-4">
                <div className="bg-sidebar-accent/30 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-sidebar-foreground">
                    QUICK STATS
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-center">
                    <div>
                      <div className="text-lg font-semibold text-sidebar-foreground">
                        6
                      </div>
                      <div className="text-xs text-sidebar-foreground/70">
                        Waitlist
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-sidebar-foreground">
                        42
                      </div>
                      <div className="text-xs text-sidebar-foreground/70">
                        Enrolled
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-sidebar-foreground">
                        8h
                      </div>
                      <div className="text-xs text-sidebar-foreground/70">
                        Avg Response
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-sidebar-foreground">
                        4.5
                      </div>
                      <div className="text-xs text-sidebar-foreground/70">
                        Rating
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="lg:pl-72">
        <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/20">
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Star className="h-5 w-5 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-bold text-foreground">KidsQueue</h1>
              </div>
              <Badge variant="secondary" className="text-xs">
                School Admin
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Mail className="h-4 w-4 " />
                Messages
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 " />
                QR Codes
              </Button>
              <Button variant="outline" size="sm">
                Settings
              </Button>
              <Button className="bg-primary hover:bg-primary/90">
                <CrownIcon className="h-4 w-4 " />
                Upgrade
              </Button>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-md bg-gradient-to-br from-primary/5 to-primary/10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Families
                </CardTitle>
                <Users className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">26</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Currently enrolled
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md bg-gradient-to-br from-success/5 to-success/10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  This Month
                </CardTitle>
                <TrendingUp className="h-5 w-5 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">+5</div>
                <p className="text-xs text-muted-foreground mt-1">
                  New applications
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md bg-gradient-to-br from-warning/5 to-warning/10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Avg Wait Time
                </CardTitle>
                <Clock className="h-5 w-5 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">2.3</div>
                <p className="text-xs text-muted-foreground mt-1">Months</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md bg-gradient-to-br from-destructive/5 to-destructive/10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Priority
                </CardTitle>
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">2</div>
                <p className="text-xs text-muted-foreground mt-1">
                  High priority
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Waitlist Management */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
                <div>
                  <CardTitle className="text-xl font-semibold">
                    Waitlist Management
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Manage students waiting for enrollment
                  </p>
                </div>
                <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search families..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-full sm:w-64"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    All Status
                  </Button>
                  <Button variant="outline" size="sm">
                    Export
                  </Button>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-primary hover:bg-primary/90">
                        <Plus className="h-4 w-4 mr-2" />
                        Add to Waitlist
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add to Waitlist</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="childName">Child's Name *</Label>
                          <Input
                            id="childName"
                            value={formData.childName}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                childName: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="parentName">
                            Parent/Guardian Name *
                          </Label>
                          <Input
                            id="parentName"
                            value={formData.parentName}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                parentName: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                email: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                phone: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="childAge">Child's Age</Label>
                          <Select
                            value={formData.childAge}
                            onValueChange={(value) =>
                              setFormData((prev) => ({
                                ...prev,
                                childAge: value,
                              }))
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select child's age" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="infant">
                                Infant (6 weeks - 15 months)
                              </SelectItem>
                              <SelectItem value="toddler">
                                Toddler (16 months - 2 years)
                              </SelectItem>
                              <SelectItem value="preschool">
                                Preschool (3-4 years)
                              </SelectItem>
                              <SelectItem value="pre-k">
                                Pre-K (4-5 years)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="preferredStartDate">
                            Preferred Start Date
                          </Label>
                          <Input
                            id="preferredStartDate"
                            type="date"
                            value={formData.preferredStartDate}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                preferredStartDate: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="additionalNotes">
                            Additional Notes
                          </Label>
                          <Textarea
                            id="additionalNotes"
                            value={formData.additionalNotes}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                additionalNotes: e.target.value,
                              }))
                            }
                            rows={3}
                          />
                        </div>
                        <div className="flex justify-end space-x-2 pt-4">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setIsDialogOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            className="bg-primary hover:bg-primary/90"
                          >
                            Add to Waitlist
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border bg-card">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b bg-muted/50">
                      <TableHead className="w-16">Position</TableHead>
                      <TableHead>Child Name</TableHead>
                      <TableHead>Parent Info</TableHead>
                      <TableHead>Age Group</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Applied</TableHead>
                      <TableHead>Est. Enrollment</TableHead>
                      <TableHead className="w-16">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.map((entry) => (
                      <TableRow key={entry.id} className="hover:bg-muted/25">
                        <TableCell className="font-medium">
                          #{entry.position}
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{entry.childName}</div>
                            <div className="text-sm text-muted-foreground">
                              Growing Minds Academy
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">
                              {entry.parentName}
                            </div>
                            <div className="text-sm text-muted-foreground flex items-center space-x-3">
                              <span className="flex items-center">
                                <Mail className="h-3 w-3 mr-1" />
                                {entry.parentContact.split(" • ")[0]}
                              </span>
                              <span className="flex items-center">
                                <Phone className="h-3 w-3 mr-1" />
                                {entry.parentContact.split(" • ")[1]}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{entry.ageGroup}</TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(entry.priority)}>
                            {entry.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(entry.status)}>
                            {entry.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(entry.appliedDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(
                            entry.estimatedEnrollment,
                          ).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
