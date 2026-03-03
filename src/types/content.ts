export type ContentBlock = 
  | string 
  | { type: "image"; src: string; caption?: string }
  | { type: "link"; text: string; url: string };

export interface Article {
  headline: string;
  subheadline?: string;
  body: ContentBlock[];
  byline?: string;
  dateline?: string;
}

export interface EditionInfo {
  volume: number;
  issue: number;
  edition: string;
  date: string;
}
