import React from 'react'
import Like from './Like'

const emotionStyles = {
  sadness: {
    bg: "bg-emotion-sadness",
    emoji: "😢"
  },
  joy: {
    bg: "bg-emotion-joy",
    emoji: "😄"
  },
  love: {
    bg: "bg-emotion-love",
    emoji: "❤️"
  },
  anger: {
    bg: "bg-emotion-anger",
    emoji: "😡"
  },
  fear: {
    bg: "bg-emotion-fear",
    emoji: "😨"
  },
  surprise: {
    bg: "bg-emotion-surprise",
    emoji: "😲"
  }
}

const ThoughtCard = ({ content, id, emotion, confidence, showLike = true, initialLikeStatus }) => {

  const style = emotionStyles[emotion] || { bg: "bg-highlight", emoji: "💭" }
  const percent = confidence ? Math.round(confidence * 100) : 0

  return (
    <div>
      <div
        className={`relative w-full min-w-0 p-3 md:p-4 font-sans text-text
        ${style.bg} 
        h-[clamp(12rem,24vw,16rem)] rounded-card shadow-card flex flex-col justify-between`}
      >

        {/* Thought */}
        <p className="m-auto text-center text-[clamp(0.9rem,1.4vw,1.125rem)] font-bold">
          {content}
        </p>

        {/* Emotion Badge */}
        <div className='flex items-center justify-between text-xs md:text-sm'>

          <div className='flex items-center gap-1 bg-surface/80 px-2 py-1 rounded-full shadow'>
            <span>{style.emoji}</span>
            <span className='capitalize'>{emotion}</span>
          </div>

          {/* Confidence Bar */}
          {confidence && (
            <div className="flex flex-col items-end w-[80px]">
              <span className="text-[10px]">{percent}%</span>
              <div className="w-full bg-border rounded-full h-1">
                <div
                  className="bg-text h-1 rounded-full"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
            </div>
          )}

        </div>

      </div>

      {showLike && <Like postid={id} initialStatus={initialLikeStatus} />}
    </div>
  )
}

export default ThoughtCard