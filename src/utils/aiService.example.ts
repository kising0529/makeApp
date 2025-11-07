// AI 응답 생성 서비스 예제
// 이 파일을 aiService.ts로 복사하고 원하는 AI 서비스를 선택하세요

import type { Suggestion } from '../types'

// ============================================
// 옵션 1: Anthropic Claude API
// ============================================
/*
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true // 주의: 프로덕션에서는 백엔드 사용 권장
})

export async function generateSuggestions(userInput: string): Promise<Suggestion[]> {
  const prompt = `당신은 소개팅/첫 만남 대화 전문가입니다.
상대방이 "${userInput}"라고 말했습니다.

다음 세 가지 톤으로 응답을 제안하고, 각 응답에 대한 호감도 팁을 JSON 형식으로 제공해주세요:
1. casual (편안한 톤)
2. polite (정중한 톤)
3. witty (재치있는 톤)

응답 형식:
{
  "suggestions": [
    {
      "response": "응답 내용",
      "tip": "호감도를 높이는 팁",
      "tone": "casual"
    },
    ...
  ]
}
`

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 1024,
    messages: [
      { role: 'user', content: prompt }
    ]
  })

  const content = message.content[0]
  if (content.type === 'text') {
    const jsonMatch = content.text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0])
      return result.suggestions
    }
  }

  throw new Error('Failed to parse AI response')
}
*/

// ============================================
// 옵션 2: OpenAI API
// ============================================
/*
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // 주의: 프로덕션에서는 백엔드 사용 권장
})

export async function generateSuggestions(userInput: string): Promise<Suggestion[]> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: '당신은 소개팅/첫 만남 대화 전문가입니다. 세 가지 톤(casual, polite, witty)으로 응답을 제안하고 각각에 대한 호감도 팁을 제공합니다.'
      },
      {
        role: 'user',
        content: `상대방이 "${userInput}"라고 말했습니다. JSON 형식으로 응답해주세요.`
      }
    ],
    response_format: { type: 'json_object' }
  })

  const result = JSON.parse(completion.choices[0].message.content || '{}')
  return result.suggestions
}
*/

// ============================================
// 옵션 3: 커스텀 백엔드 API
// ============================================
/*
export async function generateSuggestions(userInput: string): Promise<Suggestion[]> {
  const response = await fetch('/api/suggestions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ input: userInput }),
  })

  if (!response.ok) {
    throw new Error('Failed to fetch suggestions')
  }

  const data = await response.json()
  return data.suggestions
}
*/

// ============================================
// 기본값: 더미 데이터 (AI 연동 전)
// ============================================
export async function generateSuggestions(userInput: string): Promise<Suggestion[]> {
  // 시뮬레이션을 위한 딜레이
  await new Promise(resolve => setTimeout(resolve, 1000))

  // 입력을 기반으로 한 간단한 더미 응답
  const suggestions: Suggestion[] = [
    {
      response: `${userInput.length > 20 ? '오 정말 흥미롭네요!' : '오 정말요?'} 저도 그거 좋아하는데 같이 이야기 나눠보고 싶네요!`,
      tip: "상대의 관심사에 공감하면서 대화를 이어가세요. 자연스럽게 공통점을 찾는 것이 좋습니다.",
      tone: 'casual'
    },
    {
      response: "와, 그건 정말 흥미로운데요. 언제부터 그걸 좋아하셨어요?",
      tip: "질문을 통해 상대에 대해 더 알아가려는 관심을 보여주세요.",
      tone: 'polite'
    },
    {
      response: "그럼 우리 취향이 맞는 건가요? 이건 운명일지도!",
      tip: "유머러스하면서도 긍정적인 분위기를 만들어보세요. 단, 너무 부담스럽지 않게!",
      tone: 'witty'
    }
  ]

  return suggestions
}
