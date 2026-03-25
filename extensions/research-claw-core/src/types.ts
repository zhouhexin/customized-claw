/**
 * 核心类型定义
 */
// 插件 API 接口
export interface PluginApi {
  id: string
  name: string
  pluginConfig?: Record<string, unknown>
  logger: PluginLogger
  resolvePath: (input: string) => string
  registerTool: (tool: ToolDefinition) => void
  registerGatewayMethod: (method: string, handler: unknown) => void
  registerService: (service: ServiceDefinition) => void
  on: (hookName: string, handler: HookHandler, opts?: { priority?: number }) => void
}
// 日志接口
export interface PluginLogger {
  debug?: (msg: string) => void
  info: (msg: string) => void
  warn: (msg: string) => void
  error: (msg: string) => void
}
// 工具定义
export interface ToolDefinition {
  name: string
  description: string
  parameters: Record<string, unknown>
  execute: (toolCallId: string, params: Record<string, unknown>) => Promise<unknown>
}
// 服务定义
export interface ServiceDefinition {
  id: string
  start: (ctx: { stateDir: string; logger: PluginLogger }) => void | Promise<void>
  stop?: (ctx: { stateDir: string; logger: PluginLogger }) => void | Promise<void>
}
// Hook 处理器
export type HookHandler = (...args: unknown[]) => unknown | Promise<unknown>
// API 响应
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}