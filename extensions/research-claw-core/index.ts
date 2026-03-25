/**
 * 科研龙虾核心插件 - 主入口
 */

import type { PluginApi } from './src/types.js'
import { mergeConfig, type PluginConfig } from './src/config.js'
import { registerArxivModule } from './src/modules/arxiv/index.js'

const plugin = {
  id: 'research-claw-core',
  name: 'Research-Claw Core',
  description: '科研龙虾核心插件 - AI 科研助手',
  version: '0.1.0',

  register(api: PluginApi) {
    const config = mergeConfig(api.pluginConfig as PluginConfig)
    
    api.logger.info('🦞 科研龙虾核心插件已启动')
    api.logger.info(`📚 版本：${plugin.version}`)

    if (config.features?.enableArxiv) {
      registerArxivModule(api, {
        arxivBaseUrl: config.arxivBaseUrl!
      })
    }

    api.logger.info('✅ 插件初始化完成')
  }
}

export default plugin