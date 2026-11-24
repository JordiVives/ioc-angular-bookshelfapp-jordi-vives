export interface BookApi{
    id: string;
    title: string;
    description: string;
    author: string;
    category: string;
    publishedDate: string;
    numberOfPages: number;
    isRead: boolean;
}

export type CreateBookApi = Omit<BookApi, 'id'>;