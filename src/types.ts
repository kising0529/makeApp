export interface Message {
  id: string
  text: string
  timestamp: Date
}

export interface Suggestion {
  response: string
  tip: string
  tone: 'casual' | 'polite' | 'witty'
}
