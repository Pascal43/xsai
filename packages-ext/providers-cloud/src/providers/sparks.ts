import { createChatProvider, createMetadataProvider, createModelProvider, merge } from '@xsai-ext/shared-providers'

/**
 * [Sparks (Xunfei)](https://www.xfyun.cn/doc/spark/Web.html) provider.
 *
 * Sparks is a large language model service provided by iFLYTEK (讯飞).
 * 
 * @see {@link https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html}
 * @see {@link https://console.xfyun.cn/services/bm35}
 */
export const createSparks = (apiKey: string, baseURL = 'https://spark-api-open.xf-yun.com/v1/') => merge(
  createMetadataProvider('sparks'),
  createChatProvider<
    | 'spark-v1.5'
    | 'spark-v2.0'
    | 'spark-v3.0'
    | 'spark-v3.5'
  >({ apiKey, baseURL }),
  createModelProvider({ apiKey, baseURL }),
)