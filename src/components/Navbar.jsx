import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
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
        <ul className="flex justify-between gap-4">
          <li>
            <Link href="/profile">Profile</Link>
          </li>
          <li>
            <Link href="/login">Login</Link>
          </li>
          <li>
            <Link href="/signup">Sign Up</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
