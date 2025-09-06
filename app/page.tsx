
"use client";

import { useChat } from "ai/react";




// Define your own Message type matching your usage and removing UIMessage typing conflict
interface Message {
  id: string;
  role: string;
  content: string;
}

import Bubble from "./components/Bubble";
import LoadingBubble from "./components/LoadingBubble";
import PromptSuggestionsRow from "./components/PromptSuggestionsRow";

const Home = () => {
  // Properly call the hook
  const { append, isLoading, messages, input, handleInputChange, handleSubmit } = useChat();

  const noMessages = !messages || messages.length === 0;

  // Fix typing by using your own Message interface and matching message shape
  const handlePrompt = (promptText: string) => {
    const msg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: promptText,
    };
    append(msg);
  };

  return (
    <main>
      <section className={noMessages ? "" : "populated"}>
        {noMessages ? (
          <>
            <p className="strater-text">the ultimate place for movies</p>
            <br />
            <PromptSuggestionsRow onPromptClick={handlePrompt} />
          </>
        ) : (
          <>
            {messages.map((message, index) => (
              <Bubble key={`message-${index}`} message={message} />
            ))}
            {isLoading && <LoadingBubble />}
          </>
        )}
      </section>

      <form onSubmit={handleSubmit}>
        <input
          className="question-box"
          onChange={handleInputChange}
          value={input}
          placeholder="ask me about movies"
        />
        <input type="submit" />
      </form>
    </main>
  );
};

export default Home;