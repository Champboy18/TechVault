import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Package,
  Heart,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useWishlistStore } from "@/store/wishlistStore";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";
import { auth } from "@/firebase";

const AccountPage = () => {
  const [user, setUser] = useState<FirebaseUser | null>(null);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupFirstName, setSignupFirstName] = useState("");
  const [signupLastName, setSignupLastName] = useState("");
  const [signupMobileNumber, setSignupMobileNumber] = useState("");

  const { items: wishlistItems } = useWishlistStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const mockOrders = [
    {
      id: "ORD-ABC123",
      date: "2024-01-10",
      status: "Delivered",
      total: 1548,
      items: 3,
    },
    {
      id: "ORD-DEF456",
      date: "2024-01-05",
      status: "In Transit",
      total: 349,
      items: 1,
    },
  ];

  /* =======================
     NOT LOGGED IN (AUTH UI)
     ======================= */
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-secondary/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 rounded-xl h-12 mb-8">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            {/* LOGIN */}
            <TabsContent value="login">
              <div className="bg-background rounded-2xl border p-8 space-y-6">
                <div className="text-center">
                  <h1 className="text-2xl font-bold">Welcome Back</h1>
                  <p className="text-muted-foreground">
                    Sign in to your account
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                  </div>
                </div>

                <Button
                  className="w-full h-12"
                  onClick={async () => {
                    try {
                      await signInWithEmailAndPassword(
                        auth,
                        loginEmail,
                        loginPassword
                      );
                    } catch (err: any) {
                      alert(err.message);
                    }
                  }}
                >
                  Sign In
                </Button>
              </div>
            </TabsContent>

            {/* SIGNUP */}
            <TabsContent value="signup">
              <div className="bg-background rounded-2xl border p-8 space-y-6">
                <div className="text-center">
                  <h1 className="text-2xl font-bold">Create Account</h1>
                  <p className="text-muted-foreground">
                    Join TechVault today
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label>First Name</Label>
                      <Input
                        type="text"
                        placeholder="John"
                        onChange={(e) => setSignupFirstName(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Last Name</Label>
                      <Input
                        type="text"
                        placeholder="Doe"
                        onChange={(e) => setSignupLastName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Mobile Number</Label>
                    <Input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      onChange={(e) => setSignupMobileNumber(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      onChange={(e) => setSignupEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      onChange={(e) => setSignupPassword(e.target.value)}
                    />
                  </div>
                </div>

                <Button
                  className="w-full h-12"
                  onClick={async () => {
                    try {
                      await createUserWithEmailAndPassword(
                        auth,
                        signupEmail,
                        signupPassword
                      );
                    } catch (err: any) {
                      alert(err.message);
                    }
                  }}
                >
                  Create Account
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    );
  }

  /* =======================
     LOGGED IN (ACCOUNT UI)
     ======================= */
  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container-custom py-10 grid lg:grid-cols-4 gap-8">
        {/* SIDEBAR */}
        <div className="bg-background rounded-2xl border p-6 space-y-6">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarFallback>
                {user.email?.[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{user.email}</p>
            </div>
          </div>

          <nav className="space-y-1">
            <Link to="/wishlist" className="flex gap-3 p-3 rounded-xl hover:bg-secondary">
              <Heart className="h-5 w-5" /> Wishlist ({wishlistItems.length})
            </Link>
          </nav>

          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-destructive"
            onClick={() => signOut(auth)}
          >
            <LogOut className="h-5 w-5" /> Sign Out
          </Button>
        </div>

        {/* MAIN */}
        <div className="lg:col-span-3 bg-background rounded-2xl border p-8">
          <h2 className="text-xl font-semibold mb-6">Order History</h2>
          <div className="space-y-4">
            {mockOrders.map((order) => (
              <div key={order.id} className="p-4 rounded-xl bg-secondary">
                <p className="font-medium">{order.id}</p>
                <p className="text-sm text-muted-foreground">
                  {order.items} items • {order.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
