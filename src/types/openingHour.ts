export interface CreateOpeningHourInput {
  from: string;
  to?: string | null;
  openingTime: string;
  closingTime: string;
  isClosed?: boolean;
}

export interface UpdateOpeningHourInput {
  from?: string;
  to?: string | null;
  openingTime?: string;
  closingTime?: string;
  isClosed?: boolean;
}
