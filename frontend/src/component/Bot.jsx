import React, { useState } from "react";
import axios from "axios"

function Bot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    setLoading(true);
    if (!input.trim()) return;

    try {
      // Simulating API call for demo
      // setTimeout(() => {
        setMessages([
          ...messages,
          { text: input, sender: "user" },
          { text: "This is a demo response. Your backend will provide the actual response!", sender: "bot" },
        ]);
        setLoading(false);
      // }, 1000);
      
    
      const res = await axios.post("http://localhost:4007/bot/v1/message", {
        text: input,
      });
      if (res.status === 200) {
        setMessages([
          ...messages,
          { text: res.data.userMessage, sender: "user" },
          { text: res.data.botMessage, sender: "bot" },
        ]);
      }
      setLoading(false);
      
    } catch (error) {
      console.log("Error sending message:", error);
      setLoading(false);
    }

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSendMessage();
  };

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 flex flex-col overflow-hidden">

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 backdrop-blur-xl bg-gray-900/80 border-b border-gray-800/50 shadow-lg z-10">
        <div className="container mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-xl">🤖</span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              ChatBot AI
            </h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-400 font-medium">Online</span>
            </div>
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* CHAT AREA */}
      <main className="flex-1 overflow-y-auto pt-20 pb-28 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex flex-col space-y-4 py-6">

          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full space-y-6 py-12 sm:py-20">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-3xl flex items-center justify-center shadow-2xl animate-pulse">
                <span className="text-4xl sm:text-5xl">🤖</span>
              </div>
              <div className="text-center space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                  Welcome to ChatBot AI
                </h2>
                <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto px-4">
                  Your intelligent assistant is ready to help. Start a conversation below!
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl px-4 mt-8">
                <button 
                  onClick={() => setInput("Tell me a joke")}
                  className="group p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl hover:border-purple-500/40 transition-all hover:shadow-lg hover:shadow-purple-500/20"
                >
                  <div className="text-left space-y-1">
                    <div className="text-2xl mb-2">😄</div>
                    <div className="text-sm font-semibold text-gray-200 group-hover:text-purple-400 transition-colors">Tell me a joke</div>
                    <div className="text-xs text-gray-500">Get a fun response</div>
                  </div>
                </button>
                
                <button 
                  onClick={() => setInput("What can you help me with?")}
                  className="group p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl hover:border-blue-500/40 transition-all hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <div className="text-left space-y-1">
                    <div className="text-2xl mb-2">💡</div>
                    <div className="text-sm font-semibold text-gray-200 group-hover:text-blue-400 transition-colors">Your capabilities</div>
                    <div className="text-xs text-gray-500">Discover what I can do</div>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, idk) => (
                <div
                  key={idk}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
                >
                  <div className={`flex items-start space-x-2 max-w-[85%] sm:max-w-[75%] ${msg.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${
                      msg.sender === "user" 
                        ? "bg-gradient-to-br from-blue-500 to-cyan-500" 
                        : "bg-gradient-to-br from-purple-500 to-pink-500"
                    }`}>
                      <span className="text-sm">
                        {msg.sender === "user" ? "👤" : "🤖"}
                      </span>
                    </div>
                    
                    <div className={`px-4 py-3 rounded-2xl shadow-lg ${
                      msg.sender === "user"
                        ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-tr-sm"
                        : "bg-gradient-to-br from-gray-800 to-gray-900 text-gray-100 border border-gray-700/50 rounded-tl-sm"
                    }`}>
                      <p className="text-sm sm:text-base leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start animate-fadeIn">
                  <div className="flex items-start space-x-2 max-w-[75%]">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-sm">🤖</span>
                    </div>
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 text-gray-300 px-4 py-3 rounded-2xl rounded-tl-sm shadow-lg">
                      <div className="flex items-center space-x-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                          <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                        </div>
                        <span className="text-sm">Thinking...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </main>

      {/* FOOTER */}
      <footer className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-gray-900/80 border-t border-gray-800/50 shadow-2xl">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700/50 rounded-2xl sm:rounded-3xl px-4 sm:px-5 py-3 sm:py-3.5 shadow-xl hover:shadow-2xl transition-shadow">

            <input
              type="text"
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-500 text-sm sm:text-base"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />

            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || loading}
              className="ml-2 sm:ml-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-white font-semibold text-sm sm:text-base transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-purple-500/50 disabled:hover:scale-100"
            >
              <span className="hidden sm:inline">Send</span>
              <span className="sm:hidden">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </span>
            </button>

          </div>
          
          <p className="text-center text-xs text-gray-600 mt-3 hidden sm:block">
            ChatBot AI can make mistakes. Consider checking important information.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>

    </div>
  );
}

export default Bot;