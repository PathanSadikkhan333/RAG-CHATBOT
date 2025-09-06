import React from "react";
import PromptSuggestionButton from "./PromptSuggestionButton";

interface PromptSuggestionsRowProps {
  onPromptClick: (prompt: string) => void;
}

const PromptSuggestionsRow: React.FC<PromptSuggestionsRowProps> = ({ onPromptClick }) => {
  const prompts = [
    "Which movie is the first to getting oscar",
    "Which movie is the first to getting oscar in action",
    "Which movie is the first to getting oscar in story telling",
    "Which movie is the first to getting oscar in visuals",
  ];

  return (
    <div className="prompt-suggestion-row">
      {prompts.map((prompt, index) => (
        <PromptSuggestionButton
          key={`suggestion-${index}`}
          text={prompt}
          onClick={() => onPromptClick(prompt)}
        />
      ))}
    </div>
  );
};

export default PromptSuggestionsRow;
