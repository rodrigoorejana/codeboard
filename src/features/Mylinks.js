import { Container, Grid } from "@mui/material";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import SocialButton from "../components/SocialButton";
import { Titulo } from "../components/styles";

const socialMediaIcon = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    url: "https://github.com/rodrigoorejana",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    url: "https://www.linkedin.com/in/rodrigo-orejana-da-costa",
  },
  {
    name: "Email",
    icon: <AiOutlineMail />,
    url: "mailto:rodrigoorejana@gmail.com",
  },
];

const Mylinks = () => {
  return (
    <Container maxWidth="sm">
      <Grid container spacing={2}>
        
        <Grid size={12}>
          <Titulo>Links</Titulo>
        </Grid>

        {socialMediaIcon.map((socialMedia, index) => (
          <Grid size={12} key={index}>
            <SocialButton
              icon={socialMedia.icon}
              name={socialMedia.name}
              url={socialMedia.url}
            />
          </Grid>
        ))}
          
      </Grid>
    </Container>
  );
};

export default Mylinks;