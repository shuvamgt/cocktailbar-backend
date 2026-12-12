export interface SocialLinkInput {
  name: string;
  url: string;
}

export interface OpeningHourInput {
  from: string;
  to?: string | null;
  openingTime: string;
  closingTime: string;
  isClosed?: boolean;
}

export interface UpdateBarInfoInput {
  name?: string;
  email?: string | null;
  address?: string | null;
  about?: string | null;
  phone?: string | null;
  logoUrl?: string | null;
  socialLinks?: SocialLinkInput[];
  openingHour?: OpeningHourInput[];
}
