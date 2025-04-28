export interface ResultPaginator<T> {
    total: number;
    page: number;
    size: number;
    pages: number;
    items: T[];
}
