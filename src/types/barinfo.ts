export interface SocialLinkInput {
  name: string;
  url: string;
}

export interface UpdateBarInfoInput {
  name?: string;
  email?: string | null;
  address?: string | null;
  about?: string | null;
  phone?: string | null;
  logoUrl?: string | null;
  socialLinks?: SocialLinkInput[];
}
