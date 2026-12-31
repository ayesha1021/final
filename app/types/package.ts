export type Package = {
  slug: string;
  title: string;
  destination: string;
  region: string;
  nights: number;
  priceAed: number;
  imageUrl: string;
  highlights: string[];
  includes: string[];
};

export type RegionFilterProps= {
   selectedRegion: string;
  onRegionChange: (region: string) => void;
};

export type SortButtonProps ={
  onSort: () =>void;
}

