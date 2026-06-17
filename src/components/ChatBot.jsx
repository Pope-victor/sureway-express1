import { useState } from "react";

function ChatBot() {
  const [isOpen, setIsOpen] =
    useState(false);

  const [messages, setMessages] =
    useState([
      {
        sender: "bot",
        text: "Hello! Welcome to SureWay Express. How can I help you today?",
      },
    ]);

  const [input, setInput] =
    useState("");

  const getBotReply = (message) => {
    const msg =
      message.toLowerCase();

    if (
      msg.includes("track")
    ) {
      return "Use the Tracking page and enter your tracking number.";
    }

    if (
      msg.includes("quote")
    ) {
      return "Visit the Get Quote page to request a shipping estimate.";
    }

    if (
      msg.includes("delivery")
    ) {
      return "Delivery times vary depending on destination and service type.";
    }

    if (
      msg.includes("contact")
    ) {
      return "You can contact our support team through the Contact page.";
    }

    if (
      msg.includes("international")
    ) {
      return "SureWay Express provides worldwide shipping services across multiple regions.";
    }

    return "I couldn't understand that request. Please contact support for additional assistance.";
  };

  const sendMessage = () => {
    if (!input.trim())
      return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    const botMessage = {
      sender: "bot",
      text: getBotReply(
        input
      ),
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      botMessage,
    ]);

    setInput("");
  };

  return (
    <>
      {/* Floating Button */}

      {!isOpen && (
        <button
          onClick={() =>
            setIsOpen(true)
          }
          className="fixed bottom-5 right-5 bg-blue-900 hover:bg-blue-800 text-white px-5 py-3 rounded-full shadow-lg z-50"
        >
          💬 AI Assistant
        </button>
      )}

      {/* Chat Window */}

      {isOpen && (
        <div className="fixed bottom-5 right-5 w-80 bg-white shadow-2xl rounded-xl overflow-hidden z-50 border">

          <div className="bg-blue-900 text-white p-3 flex justify-between items-center">

            <span className="font-bold">
              SureWay AI Assistant
            </span>

            <button
              onClick={() =>
                setIsOpen(false)
              }
              className="text-xl"
            >
              ×
            </button>

          </div>

          <div className="h-80 overflow-y-auto p-3 space-y-2">

            {messages.map(
              (
                msg,
                index
              ) => (
                <div
                  key={index}
                  className={`p-2 rounded text-sm ${
                    msg.sender ===
                    "user"
                      ? "bg-blue-100 text-right"
                      : "bg-gray-100"
                  }`}
                >
                  {msg.text}
                </div>
              )
            )}

          </div>

          <div className="flex border-t">

            <input
              value={input}
              onChange={(e) =>
                setInput(
                  e.target.value
                )
              }
              onKeyDown={(e) =>
                e.key ===
                  "Enter" &&
                sendMessage()
              }
              placeholder="Ask something..."
              className="flex-1 p-3 outline-none"
            />

            <button
              onClick={
                sendMessage
              }
              className="bg-blue-900 text-white px-4"
            >
              Send
            </button>

          </div>

        </div>
      )}
    </>
  );
}

export default ChatBot;