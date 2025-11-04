import "../../styles/UserBotMessages.css";

interface UserMessageProps {
  text: string | File;
  type?: "texto" | "imagen";
}

export default function UserMessage({ text, type }: UserMessageProps) {
  return (
    <div className="container d-flex justify-content-end align-items-center message-appear">
      <div className="fs-5 mx-3 my-4">
        {type === "texto" && typeof text === "string" ? (
          text
        ) : type === "imagen" && text instanceof File ? (
          <img
            src={URL.createObjectURL(text)}
            alt="Imagen enviada por el usuario"
            className="rounded"
            style={{ maxWidth: "100%", maxHeight: "200px" }}
          />
        ) : null}
      </div>
    </div>
  );
}
