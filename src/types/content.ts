export type Slug = {
  current: string;
};

export type SanityReference = {
  _type: "reference";
  _ref: string;
};

export type SanityFile = {
  _type?: "file";
  asset?: SanityReference & {
    url?: string;
    originalFilename?: string;
  };
};

export type SanityImage = {
  _type?: "image";
  asset?: SanityReference & {
    url?: string;
    metadata?: {
      dimensions?: {
        width?: number;
        height?: number;
        aspectRatio?: number;
      };
      lqip?: string;
    };
  };
  alt?: string;
  caption?: string;
};

export type ExternalLink = {
  label: string;
  url: string;
  description?: string;
};

export type Seo = {
  title?: string;
  description?: string;
  image?: SanityImage;
};

export type PortableTextChild = {
  _type?: string;
  text?: string;
  marks?: string[];
};

export type PortableTextBlock = {
  _key?: string;
  _type: string;
  style?: string;
  children?: PortableTextChild[];
  [key: string]: unknown;
};

export type Author = {
  _id: string;
  name: string;
  slug?: string;
  role?: string;
  location?: string;
  image?: SanityImage;
  bio?: string;
  links?: ExternalLink[];
};

export type Category = {
  _id: string;
  title: string;
  slug?: string;
  description?: string;
};

export type Tag = {
  _id: string;
  title: string;
  slug?: string;
  description?: string;
};

export type BlogPostListItem = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: SanityImage;
  publishedAt?: string;
  updatedAt?: string;
  featured?: boolean;
  readingTime?: number;
  author?: Author;
  categories?: Category[];
  tags?: Tag[];
  seo?: Seo;
};

export type BlogPost = BlogPostListItem & {
  body?: PortableTextBlock[];
  relatedPosts?: BlogPostListItem[];
};

export type ProjectListItem = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: SanityImage;
  status?: "planned" | "in-progress" | "shipped" | "archived";
  techStack?: string[];
  links?: ExternalLink[];
  featured?: boolean;
  publishedAt?: string;
  seo?: Seo;
};

export type Project = ProjectListItem & {
  problem?: string;
  solution?: string;
  architecture?: string;
  challenges?: string[];
  lessonsLearned?: string[];
  futureImprovements?: string[];
  body?: PortableTextBlock[];
  screenshots?: SanityImage[];
};

export type BookNote = {
  _id: string;
  title: string;
  slug: string;
  bookAuthor?: string;
  excerpt?: string;
  coverImage?: SanityImage;
  status?: "reading" | "finished" | "paused";
  rating?: number;
  publishedAt?: string;
  tags?: Tag[];
  body?: PortableTextBlock[];
  readingTime?: number;
  seo?: Seo;
};

export type ResumeExperience = {
  company?: string;
  role?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  highlights?: string[];
};

export type ResumeEducation = {
  institution?: string;
  degree?: string;
  startDate?: string;
  endDate?: string;
};

export type SkillGroup = {
  title?: string;
  skills?: string[];
};

export type Resume = {
  _id: string;
  title?: string;
  summary?: string;
  cvFile?: SanityFile;
  experience?: ResumeExperience[];
  education?: ResumeEducation[];
  skillGroups?: SkillGroup[];
  languages?: string[];
  seo?: Seo;
};

export type NowPage = {
  _id: string;
  title?: string;
  updatedAt?: string;
  intro?: string;
  focusAreas?: Array<{
    title?: string;
    description?: string;
  }>;
  body?: PortableTextBlock[];
  seo?: Seo;
};

export type UsesPage = {
  _id: string;
  title?: string;
  intro?: string;
  groups?: Array<{
    title?: string;
    items?: Array<{
      name?: string;
      description?: string;
      link?: string;
    }>;
  }>;
  seo?: Seo;
};

export type HomepageContent = {
  featuredPosts: BlogPostListItem[];
  featuredProjects: ProjectListItem[];
  latestPosts: BlogPostListItem[];
  author: Author | null;
  nowPage: NowPage | null;
};


