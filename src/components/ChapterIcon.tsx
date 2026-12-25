import { Bot, CircuitBoard, Cpu, ShieldCheck, Sparkles } from 'lucide-react'
import type { ChapterUnit } from '../types'

export function ChapterIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: ChapterUnit['iconName']
  className?: string
}) {
  switch (name) {
    case 'cpu':
      return <Cpu className={className} />
    case 'bot':
      return <Bot className={className} />
    case 'sparkles':
      return <Sparkles className={className} />
    case 'circuit':
      return <CircuitBoard className={className} />
    case 'shield':
      return <ShieldCheck className={className} />
  }
}
