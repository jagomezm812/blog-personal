export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  tags: string[];
  featured?: boolean;
  coverImage?: string;
}

export interface Author {
  name: string;
  bio: string;
  avatar: string;
  social: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    email?: string;
  };
}

export interface NewsletterSubscription {
  email: string;
  subscribedAt: Date;
  isActive: boolean;
}
