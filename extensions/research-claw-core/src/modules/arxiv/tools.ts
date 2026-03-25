/**
 * arXiv 模块 - 工具层（定义 AI 可调用的工具）
 */

import type { PluginApi, ToolDefinition } from '../../types.js'
import { ArxivService } from './service.js'
import type { ArxivSearchOptions } from './types.js'

export function createArxivTools(service: ArxivService): ToolDefinition[] {
  const tools: ToolDefinition[] = []

  // ── 工具 1: arxiv_search ──────────────────────────────────

  tools.push({
    name: 'arxiv_search',
    description: '搜索 arXiv 论文，返回匹配的论文列表',
    parameters: {
      type: 'object',
      properties: {
        query: { 
          type: 'string', 
          description: '搜索关键词（如 "Transformer", "BERT"）' 
        },
        category: { 
          type: 'string', 
          description: '分类过滤（如 "cs.AI", "cs.LG", "physics"）' 
        },
        limit: { 
          type: 'number', 
          description: '返回数量', 
          default: 10,
          minimum: 1,
          maximum: 100
        }
      },
      required: ['query']
    },
    execute: async (_toolCallId: string, params: Record<string, unknown>) => {
      try {
        const options: ArxivSearchOptions = {
          query: params.query as string,
          category: params.category as string | undefined,
          limit: (params.limit as number) || 10
        }

        const papers = await service.search(options)
        
        return {
          success: true,
          data: papers,
          message: `找到 ${papers.length} 篇论文`
        }
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : String(error)
        }
      }
    }
  })

  // ── 工具 2: arxiv_get_by_id ───────────────────────────────

  tools.push({
    name: 'arxiv_get_by_id',
    description: '根据 arXiv ID 获取论文详情',
    parameters: {
      type: 'object',
      properties: {
        arxiv_id: { 
          type: 'string', 
          description: 'arXiv ID（如 "2301.12345" 或 "2301.12345v1"）' 
        }
      },
      required: ['arxiv_id']
    },
    execute: async (_toolCallId: string, params: Record<string, unknown>) => {
      try {
        const arxivId = params.arxiv_id as string
        const paper = await service.getById(arxivId)
        
        if (paper) {
          return {
            success: true,
            data: paper
          }
        } else {
          return {
            success: false,
            error: '未找到该论文'
          }
        }
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : String(error)
        }
      }
    }
  })

  return tools
}

export function registerArxivModule(api: PluginApi, config: { arxivBaseUrl: string }) {
  const logger = api.logger
  const service = new ArxivService(config.arxivBaseUrl, logger)
  
  // 注册工具
  const tools = createArxivTools(service)
  tools.forEach(tool => api.registerTool(tool))
  
  logger.info(`✅ arXiv 工具已注册 (${tools.length} 个)`)

  // 注册 RPC 方法（供 Dashboard 调用）
  api.registerGatewayMethod('rc.arxiv.search', async (options: ArxivSearchOptions) => {
    return await service.search(options)
  })

  logger.info('✅ arXiv RPC 方法已注册：rc.arxiv.search')
}