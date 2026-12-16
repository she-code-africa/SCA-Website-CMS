// export type MediaType = "blog" | "video" | "image";

// export type Media = {
//   _id: string;
//   title: string;
//   description: string;
//   type: MediaType;
//   author: string;
//   tag: string;
//   link?: string;
//   videoLink?: string;
//   blogLink?: string;
//   dateCreated?: string; // ISO string
//   coverImage?: string | null;
//   images?: string[]; // Array of image URLs
//   createdAt?: string; // ISO string
//   updatedAt?: string; // ISO string

//   [key: string]: any;
// };

// export type MediaFiltersType = {
//   search?: string;
//   type?: "" | MediaType;
// };

// // Fix: Alias the type so the API and Components can find "MediaFilters"
// export type MediaFilters = MediaFiltersType;

// export type MediaUpsertInput = {
//   title: string;
//   description: string;
//   type: MediaType;
//   author: string;
//   tag: string;
//   link: string;
//   dateCreated: string;
//   coverImage?: File | null;
//   images?: (File | string)[];
// };

export type MediaType = "blog" | "video" | "image";

// Data returned by the backend
export type Media = {
  _id: string;
  title: string;
  description: string;
  type: MediaType;
  author: string;
  tag: string;
  link?: string;
  videoLink?: string;
  blogLink?: string;
  dateCreated?: string;
  coverImage?: string | null;
  images?: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type MediaFiltersType = {
  search?: string;
  type?: "" | MediaType;
};

export type MediaFilters = MediaFiltersType;

// Data being submitted to the backend
export type MediaUpsertInput = {
  title: string;
  description: string;
  type: MediaType;
  author: string;
  tag: string;
  link: string;
  dateCreated: string;
  coverImage?: File | null;
  images?: (File | string)[];
};