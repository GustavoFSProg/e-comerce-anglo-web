import styled from "styled-components";

const Container = styled.div`
  display: flex;
  width: 100%;
  height: auto;
  background-color: #f80;
  position: absolute;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 27px;
  margin-top: 130px;

  /* 
  @media screen and (max-width: 968px) {
    display: flex;
    margin-left: 7px;
  } */
`;

function Footer() {
  return (
    <>
      <Container>
        <h4 style={{ fontSize: "14px" }}>
          <span>
            Desenvolvido por
            <br />
            Gustavo Sohne - 2026
          </span>
        </h4>
      </Container>
    </>
  );
}

export default Footer;
