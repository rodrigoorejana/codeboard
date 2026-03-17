
import { Button } from "@mui/material";


const SocialButton = ({ icon, name, subtitle, url }) => {
  return (
    <Button
      variant="outlined"
      fullWidth
      href={url}
      target="_blank"
      sx={{
        justifyContent: "flex-start",
        gap: 2,
        backgroundColor: "#fff",
        color: "#534c4c",
        borderColor: "#534c4c",
        "&:hover": {
          backgroundColor: "#f0f0f0",
          borderColor: "#534c4c"
        }
      }}
    >
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        {icon}

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span>{name}</span>
          {subtitle && (
            <small style={{ opacity: 0.7 }}>
              {subtitle}
            </small>
          )}
        </div>
      </div>
    </Button>
  );
};

export default SocialButton;