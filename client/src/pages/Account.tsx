import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, User as UserIcon } from "lucide-react";

export default function Account() {
  // TODO: remove mock functionality
  const orders = [
    { id: "ORD-2025-001", date: "2025-01-15", status: "Delivered", total: 89.97, items: 3 },
    { id: "ORD-2025-002", date: "2025-01-18", status: "Shipped", total: 129.98, items: 2 },
    { id: "ORD-2025-003", date: "2025-01-20", status: "Processing", total: 59.99, items: 1 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered": return "bg-chart-2 text-white";
      case "Shipped": return "bg-primary text-white";
      case "Processing": return "bg-muted text-muted-foreground";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <h1 className="text-3xl font-semibold mb-8" data-testid="text-account-title">My Account</h1>

          <Tabs defaultValue="orders">
            <TabsList>
              <TabsTrigger value="orders" data-testid="tab-orders">
                <Package className="h-4 w-4 mr-2" />
                Orders
              </TabsTrigger>
              <TabsTrigger value="profile" data-testid="tab-profile">
                <UserIcon className="h-4 w-4 mr-2" />
                Profile
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="mt-6">
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id} className="p-6" data-testid={`card-order-${order.id}`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="font-semibold" data-testid={`text-order-id-${order.id}`}>{order.id}</h3>
                          <Badge className={getStatusColor(order.status)} data-testid={`badge-status-${order.id}`}>
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground" data-testid={`text-order-date-${order.id}`}>
                          Order placed: {order.date}
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid={`text-order-items-${order.id}`}>
                          {order.items} items
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Total</p>
                          <p className="text-lg font-semibold" data-testid={`text-order-total-${order.id}`}>
                            ${order.total.toFixed(2)}
                          </p>
                        </div>
                        <Button variant="outline" data-testid={`button-view-${order.id}`}>
                          View Details
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="profile" className="mt-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium" data-testid="text-profile-name">John Doe</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium" data-testid="text-profile-email">john.doe@example.com</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Member Since</p>
                    <p className="font-medium" data-testid="text-profile-joined">January 2025</p>
                  </div>
                  <Button variant="outline" data-testid="button-edit-profile">
                    Edit Profile
                  </Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
