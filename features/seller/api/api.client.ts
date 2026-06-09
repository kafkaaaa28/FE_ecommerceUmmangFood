import axios from 'axios';

export type SearchCatalogProduct = {
  id: string;
  name: string;
  productMedias?: Array<{
    url: string;
  }>;
};

export type SearchCatalogCategory = {
  id: string;
  name: string;
  slug: string;
};

export type SearchCatalogResult = {
  data: {
    products: SearchCatalogProduct[];
    categories: SearchCatalogCategory[];
  };
};

export const searchCatalog = async (query: string) => {
  const res = await axios.get('/api/products/search-catalog', {
    params: { query },
  });
  return res.data.data as SearchCatalogResult;
};
