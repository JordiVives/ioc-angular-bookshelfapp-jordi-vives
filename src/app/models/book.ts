export interface Book {
    id: string;
    title: string;
    description: string;
    author: string;
    category: string;
    publishedDate: Date;
    numberOfPages: number;
    isRead: boolean;
}