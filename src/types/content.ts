export interface Article {
  headline: string;
  subheadline?: string;
  body: string[];
  byline?: string;
  dateline?: string;
}

export interface EditionInfo {
  volume: number;
  issue: number;
  edition: string;
  date: string;
}
