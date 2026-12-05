export interface Cabin {
  id: number;
  name: string;
  image: string;
  discount: number;
  created_at: string;
  description: string | null;
  maxCapacity: number;
  regularPrice: number;
}

export type CabinFormValues = Omit<Cabin, "id" | "created_at" | "image"> & {
  image: FileList | string;
};

export type NewCabin = Omit<Cabin, "id" | "created_at" | "image"> & {
  image: File | string;
};

/************************************************************************ */

export type Guest = {
  id: number;
  email: string;
  fullName: string;
  created_at: string;
  nationalID: string | null;
  countryFlag: string | null;
  nationality: string | null;
};

/************************************************************************ */
export type BookingStatus = "unconfirmed" | "checked-in" | "checked-out";

export type Booking = {
  id: number;
  created_at: string;
  startDate: string;
  endDate: string;
  numNights: number;
  numGuests: number;
  cabinPrice: number;
  extraPrice: number;
  totalPrice: number;
  status: BookingStatus | string;
  hasBreakfast: boolean;
  isPaid: boolean;
  observations: string | null;
  cabinId: number;
  guestId: number;
  cabins: Cabin | null;
  guests: Guest | null;
};
/************************************************************************ */

export interface Settings {
  id: number;
  created_at: string;
  minBookingLength: number;
  maxBookingLength: number;
  maxGuestPerBooking: number;
  breakfastPrice: number;
}

export type SettingsFormValues = Omit<Settings, "id" | "created_at">;
export type UpdateSettingPayload = Partial<Omit<Settings, "id" | "created_at">>;
