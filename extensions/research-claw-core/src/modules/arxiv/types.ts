/**
 * arXiv 模块 - 类型定义
 */

export interface ArxivPaper {
  id: string
  title: string
  authors: string[]
  abstract: string
  published: string
  url: string
  pdfUrl: string
  categories: string[]
}

export interface ArxivSearchOptions {
  query: string
  category?: string
  limit?: number
  sortBy?: 'relevance' | 'lastUpdatedDate' | 'submittedDate'
  sortOrder?: 'ascending' | 'descending'
}