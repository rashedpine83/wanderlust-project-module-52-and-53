"use client";
import { authClient } from "@/lib/auth-client";
import { Avatar, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <div className="bg-white shadow-md">
      <nav className="flex items-center justify-between p-4  container mx-auto">
        <ul className="flex justify-between gap-4">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/destinations">Destinations</Link>
          </li>
          <li>
            <Link href="/my-booking">My Booking</Link>
          </li>
          <li>
            <Link href="/add-destination">Add Destination</Link>
          </li>
        </ul>
        <div>
          <Link href="/">
            <Image
              src={"/assets/wanderlast.png"}
              alt="Logo"
              height={50}
              width={100}
            />
          </Link>
        </div>
        <ul className="flex justify-between gap-4 items-center">
          <li>
            <Link href="/profile">Profile</Link>
          </li>
          {user ? (
            <>
              <li>
                <Avatar>
                  <Avatar.Image alt="John Doe" src={user?.image} />
                  <Avatar.Fallback>{user?.name?.charAt(0)}</Avatar.Fallback>
                </Avatar>
              </li>

              <Button
                variant="primary"
                onClick={() => {
                  authClient.signOut();
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <li>
                <Link href="/login">Login</Link>
              </li>
              <li>
                <Link href="/signup">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
