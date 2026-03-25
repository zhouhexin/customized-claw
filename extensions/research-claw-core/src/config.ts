/**
 * 配置管理
 */

export interface PluginConfig {
  arxivBaseUrl?: string
  debug?: boolean
  features?: {
    enableArxiv?: boolean
  }
}

export const defaultConfig: PluginConfig = {
  arxivBaseUrl: 'http://export.arxiv.org/api/query',
  debug: false,
  features: {
    enableArxiv: true
  }
}

export function mergeConfig(user: PluginConfig): PluginConfig {
  return {
    ...defaultConfig,
    ...user,
    features: {
      ...defaultConfig.features,
      ...user.features
    }
  }
}