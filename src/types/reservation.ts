export type ReservationStatus = "PENDING" | "CONFIRMED" | "REJECTED" | "CANCELLED"| "COMPLETED";

export interface CreateReservationInput {
  name: string;
  phone: string;
  guests: number;
  date: Date;
  message?: string | null;
  status?: ReservationStatus;
}

export interface UpdateReservationInput {
  name?: string;
  phone?: string;
  guests?: number;
  date?: Date;
  message?: string | null;
  status?: ReservationStatus;
}
