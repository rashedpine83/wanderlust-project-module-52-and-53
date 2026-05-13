"use client";
import { authClient } from "@/lib/auth-client";
import { Button, Card, DateField, Label } from "@heroui/react";
import React, { useState } from "react";

const BookingCard = ({ data }) => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [departureDate, setDepartureDate] = useState(null);

  const { _id, price, imageUrl, destinationName, country } = data;
  const handleBooking = async () => {
    const bookingData = {
      userId: user?.id,
      userName: user?.name,
      userEmail: user?.email,
      userImage: user?.image,
      destinationId: _id,
      price,
      imageUrl,
      destinationName,
      country,
      departureDate: new Date(departureDate),
    };
    const response = await fetch("http://localhost:5000/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingData),
    });
    const result = await response.json();
    if (response.ok) {
      alert("Booking successful!");
    } else {
      alert("Booking failed: " + result.message);
    }
  };

  return (
    <Card className="p-6 rounded-none border text-center">
      <p className="text-sm text-muted">Stating from</p>
      <h2 className="text-2xl font-bold text-cyan-600">${price}</h2>
      <p className="text-sm text-muted">per person</p>
      <DateField
        onChange={setDepartureDate}
        className="w-[256px]"
        name="departureDate"
      >
        <Label>Departure Date</Label>
        <DateField.Group>
          <DateField.Input>
            {(segment) => <DateField.Segment segment={segment} />}
          </DateField.Input>
        </DateField.Group>
      </DateField>
      <Button
        onClick={handleBooking}
        className="rounded-none bg-cyan-600 text-white hover:bg-cyan-900 w-full mt-4"
      >
        Book Now
      </Button>
    </Card>
  );
};

export default BookingCard;
