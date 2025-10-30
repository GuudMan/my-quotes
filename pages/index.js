// pages/index.js
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Home() {
  const [quotes, setQuotes] = useState([])
  const [newQuote, setNewQuote] = useState('')

  // 加载语录列表
  useEffect(() => {
    fetchQuotes()
  }, [])

  const fetchQuotes = async () => {
    const { data, error } = await supabase
      .from('quotes')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) console.error('Error fetching quotes:', error)
    else setQuotes(data)
  }

  // 添加新语录
  const addQuote = async () => {
    if (!newQuote.trim()) return
    const { data, error } = await supabase
      .from('quotes')
      .insert([{ content: newQuote }])
    if (error) {
      console.error('Error adding quote:', error)
    } else {
      setNewQuote('') // 清空输入框
      fetchQuotes()   // 重新获取列表
    }
  }

  // 删除语录
  const deleteQuote = async (id) => {
    const { error } = await supabase
      .from('quotes')
      .delete()
      .match({ id })
    if (error) {
      console.error('Error deleting quote:', error)
    } else {
      fetchQuotes()
    }
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">我的语录收藏夹</h1>
      
      {/* 添加语录的表单 */}
      <div className="flex mb-6">
        <input
          type="text"
          value={newQuote}
          onChange={(e) => setNewQuote(e.target.value)}
          placeholder="输入你喜欢的句子..."
          className="flex-grow p-2 border border-gray-300 rounded-l"
          onKeyPress={(e) => e.key === 'Enter' && addQuote()}
        />
        <button
          onClick={addQuote}
          className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
        >
          添加
        </button>
      </div>

      {/* 语录列表 */}
      <ul>
        {quotes.map((quote) => (
          <li key={quote.id} className="border-b border-gray-200 py-4 flex justify-between items-center">
            <span>{quote.content}</span>
            <button
              onClick={() => deleteQuote(quote.id)}
              className="text-red-500 hover:text-red-700"
            >
              删除
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}