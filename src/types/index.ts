export interface Business {
    id: string;
    name: string;
    created: string;
  }
  
  export interface Article {
    id: string;
    name: string;
    qty: number;
    selling_price: number;
    business_id: string;
    created: string;
  }