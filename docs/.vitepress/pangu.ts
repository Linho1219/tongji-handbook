import type { Token } from 'markdown-it'
import pangu from 'pangu'
import { MarkdownRenderer } from 'vitepress'

function getPrevChar(tokens: Token[], index: number) {
  for (let i = index - 1; i >= 0; i--) {
    const { content, type } = tokens[i]
    if (type === 'html_inline') return ''
    if (content && content.length) return content.slice(-1)!
  }
  return ''
}

const mdPangu = (md: MarkdownRenderer) => {
  const spacingItems = ['code_inline', 'math_inline']
  md.renderer.rules.text = (tokens, index) => {
    const prevChar = getPrevChar(tokens, index)
    return pangu.spaceText(prevChar + tokens[index].content).slice(prevChar.length)
  }

  spacingItems.forEach((item) => {
    const orig = md.renderer.rules[item]
    if (typeof orig !== 'function') {
      console.error('找不到需要添加空格的 rule:', item)
      return
    }
    md.renderer.rules[item] = (tokens, index, options, env, self) => {
      const content = tokens[index].content ?? ''
      const prevChar = getPrevChar(tokens, index)
      const prefix = pangu.spaceText(prevChar + (content.at(0) ?? '')).slice(prevChar.length, -1)
      return prefix + orig(tokens, index, options, env, self)
    }
  })
}
export default mdPangu
