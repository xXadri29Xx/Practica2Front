export type Country = {
  flags: {
    png: string;
  };
  name: {
    common: string;
    official: string;
  };
  capital?: string[];
  region?: string;
  population?: number;
  languages?: Record<string, string>;
}

export type Countries = Country[];