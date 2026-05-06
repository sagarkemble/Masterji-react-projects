// Individual quote object
export default interface Quote {
  id: number;
  author: string;
  authorSlug: string;
  content: string;
  tags: string[];
  length: number;
  dateAdded: string;
  dateModified: string;
}
