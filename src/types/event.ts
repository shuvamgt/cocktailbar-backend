export interface CreateEventInput {
  title: string;
  time:string
  slug: string;
  description?: string | null;
  image?: string | null;
  startDate: Date;
  endDate?: Date | null;
  location?: string | null;
  isPublished?: boolean;
  isCancelled?: boolean;
}

export interface UpdateEventInput {
  title?: string;
  time?: string | null;
  slug?: string;
  description?: string | null;
  image?: string | null;
  startDate?: Date;
  endDate?: Date | null;
  location?: string | null;
  isPublished?: boolean;
  isCancelled?: boolean;
}
