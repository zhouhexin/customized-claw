/**
 * arXiv 模块 - 服务层（实际调用 API）
 */

import type { PluginLogger } from '../../types.js'
import type { ArxivPaper, ArxivSearchOptions } from './types.js'

export class ArxivService {
  private baseUrl: string
  private logger: PluginLogger

  constructor(baseUrl: string, logger: PluginLogger) {
    this.baseUrl = baseUrl
    this.logger = logger
  }

  async search(options: ArxivSearchOptions): Promise<ArxivPaper[]> {
    const { query, category, limit = 10, sortBy = 'relevance', sortOrder = 'descending' } = options

    this.logger.info(`🔍 搜索 arXiv: ${query}`)

    try {
      const searchQuery = encodeURIComponent(query)
      let url = `${this.baseUrl}?search_query=${searchQuery}&start=0&max_results=${limit}&sortBy=${sortBy}&sortOrder=${sortOrder}`
      
      if (category) {
        url += `&cat=${category}`
      }

      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`arXiv API 返回错误：${response.status}`)
      }
      
      const xml = await response.text()
      const papers = this.parseXml(xml)
      
      this.logger.info(`✅ 找到 ${papers.length} 篇论文`)
      return papers
    } catch (error) {
      this.logger.error(`❌ arXiv 搜索失败：${error}`)
      throw error
    }
  }

  async getById(id: string): Promise<ArxivPaper | null> {
    this.logger.info(`📄 获取论文详情：${id}`)
    
    const url = `${this.baseUrl}?id_list=${id}`
    
    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`arXiv API 返回错误：${response.status}`)
      }
      
      const xml = await response.text()
      const papers = this.parseXml(xml)
      return papers[0] || null
    } catch (error) {
      this.logger.error(`❌ 获取论文失败：${error}`)
      return null
    }
  }

  private parseXml(xml: string): ArxivPaper[] {
    // TODO: 实现 XML 解析（需要 xml2js 库）
    this.logger.warn('⚠️ XML 解析尚未实现，返回空结果')
    return []
  }
}