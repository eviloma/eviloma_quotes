export interface TextBubbleProps {
  username: string;
  message: string;
  avatar: string | null;
}

export const TextBubble = ({ username, message, avatar }: TextBubbleProps) => (
  <div
    style={{
      backgroundColor: "transparent",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "flex-start",
      minWidth: "512px",
      maxHeight: "512px",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        display: "flex",
        gap: "8px",
        maxWidth: "420px",
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          overflow: "hidden",
          display: "flex",
        }}
      >
        <img
          src={avatar ?? `https://placehold.co/512/313244/FFFFFF/png?text=${username[0]}`}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <span
          style={{
            fontSize: "28px",
            fontWeight: 500,
            color: "white",
            fontFamily: "sans-serif, emoji",
          }}
        >
          {username}
        </span>
        <div
          style={{
            backgroundColor: "#313244",
            borderRadius: "32px",
            borderTopLeftRadius: "8px",
            padding: "16px 16px",
            boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
            border: "1px solid #e2e8f0",
            display: "flex",
          }}
        >
          <p
            style={{
              fontSize: "28px",
              color: "white",
              lineHeight: 1.6,
              margin: 0,
              fontFamily: "sans-serif, emoji",
            }}
          >
            {message}
          </p>
        </div>
      </div>
    </div>
  </div>
);
