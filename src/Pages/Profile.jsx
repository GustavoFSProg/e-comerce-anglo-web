import styled from "styled-components";

const Card = styled.div`
  display: flex;
  /* width: 80%; */
  height: 500px;
  background: lightgray;
  /* background: #e07800; */
  /* background: #292f32; */

  align-items: center;
  /* justify-content: center; */
  flex-direction: column;
  margin-top: 20px;
  border-radius: 4px;
  color: black;
  border: 1px solid darkgrey;

  @media screen and (max-width: 750px) {
    display: flex;
    /* flex-direction: column; */
    width: 100%;
    height: 430px;
    padding-top: 33px;
    /* padding-bottom: 33px; */
  }
`;

function Profile() {
  return <></>;
}
