import { useState } from 'react'

interface Message {
  id: string
  text: string
  timestamp: Date
}

interface Suggestion {
  response: string
  tip: string
  tone: 'casual' | 'polite' | 'witty'
}

function App() {
  const [currentInput, setCurrentInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const generateSuggestions = async (input: string) => {
    setIsLoading(true)

    // 더미 데이터로 시연 (실제로는 AI API 연동 필요)
    await new Promise(resolve => setTimeout(resolve, 1000))

    // input을 활용한 더 다양한 응답 생성
    const dummySuggestions: Suggestion[] = [
      {
        response: `${input.length > 20 ? '오 정말 흥미롭네요!' : '오 정말요?'} 저도 그거 좋아하는데 같이 이야기 나눠보고 싶네요!`,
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

    setSuggestions(dummySuggestions)
    setIsLoading(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentInput.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      text: currentInput,
      timestamp: new Date()
    }

    setMessages([newMessage, ...messages])
    generateSuggestions(currentInput)
    setCurrentInput('')
  }

  const getToneColor = (tone: string) => {
    switch (tone) {
      case 'casual': return 'bg-blue-100 border-blue-300'
      case 'polite': return 'bg-green-100 border-green-300'
      case 'witty': return 'bg-purple-100 border-purple-300'
      default: return 'bg-gray-100 border-gray-300'
    }
  }

  const getToneBadgeColor = (tone: string) => {
    switch (tone) {
      case 'casual': return 'bg-blue-500'
      case 'polite': return 'bg-green-500'
      case 'witty': return 'bg-purple-500'
      default: return 'bg-gray-500'
    }
  }

  const getToneLabel = (tone: string) => {
    switch (tone) {
      case 'casual': return '편안한 톤'
      case 'polite': return '정중한 톤'
      case 'witty': return '재치있는 톤'
      default: return ''
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">💬 소개팅 대화 어시스턴트</h1>
          <p className="text-gray-600">상대가 한 말을 입력하면, 호감도 높이는 응답 팁을 알려드려요!</p>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <form onSubmit={handleSubmit}>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              상대방이 한 말
            </label>
            <textarea
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              placeholder='예: "저 영화 보는 거 정말 좋아해요!"'
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none resize-none"
              rows={3}
            />
            <button
              type="submit"
              disabled={isLoading || !currentInput.trim()}
              className="mt-4 w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '분석 중...' : '💡 응답 제안 받기'}
            </button>
          </form>
        </div>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">📝 추천 응답</h2>
            <div className="space-y-4">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className={`${getToneColor(suggestion.tone)} border-2 rounded-2xl p-5 hover:shadow-md transition-shadow`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`${getToneBadgeColor(suggestion.tone)} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {getToneLabel(suggestion.tone)}
                    </span>
                  </div>
                  <p className="text-gray-800 font-medium mb-3 text-lg">
                    "{suggestion.response}"
                  </p>
                  <div className="bg-white bg-opacity-60 rounded-lg p-3 border border-gray-200">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">💡 Tip:</span> {suggestion.tip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Message History */}
        {messages.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📜 대화 히스토리</h2>
            <div className="space-y-3">
              {messages.map((message) => (
                <div key={message.id} className="border-l-4 border-pink-400 pl-4 py-2">
                  <p className="text-gray-700">{message.text}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {message.timestamp.toLocaleTimeString('ko-KR')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {messages.length === 0 && suggestions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <p className="text-gray-500 text-lg">
              상대방의 말을 입력하고 완벽한 응답을 준비하세요!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
