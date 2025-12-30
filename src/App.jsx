import { useState } from 'react'
import './App.css' // 수정된 CSS 파일을 불러옵니다.

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <h1 className="title">Pure CSS Counter</h1>
      
      <div className="counter-card">
        <div className="count-display">{count}</div>
        
        <div className="button-group">
          <button 
            className="btn btn-increase" 
            onClick={() => setCount(count + 1)}
          >
            증가
          </button>
          <button 
            className="btn btn-decrease" 
            onClick={() => setCount(count - 1)}
          >
            감소
          </button>
        </div>
      </div>
      
      <p style={{ marginTop: '2rem', color: '#94a3b8' }}>
        기본 CSS 파일을 활용한 순수 스타일링 버전입니다.
      </p>
    </div>
  )
}

export default App