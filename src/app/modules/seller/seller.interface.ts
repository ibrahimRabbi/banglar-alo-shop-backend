export interface Tseller {
    storeName: string;
    ownerName: string;
    email: string;
    role : 'seller';
    phone: string;
    category: string;
    address: string;
    websiteUrl: string;
    password: string;
    isDeleted?: boolean;
}