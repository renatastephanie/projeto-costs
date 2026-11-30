import { useLocation } from "react-router-dom";
import { Message } from "../layout/Message";
import { Container } from "../layout/Container";
import {LinkButton} from "../layout/LinkButton";
import styles from "./Projects.module.scss";

export const Projects = () => {
  const location = useLocation();
  let message = "";
  if (location.state) {
    message = location.state.message;
  }
  return (
    <div className={styles.projectContainer}>
      <div className={titleContainer}>
        <h1>Meus projetos</h1>
        <LinkButton to="/newproject" text="Criar Projeto" />
        <a href="#">Novo Projeto</a>
      </div>
      
      {message && <Message type="success" msg={message} />}
      
      <Container customClass="start">
        <p>Projetos...</p>
      </Container>
    </div>
  );
};
