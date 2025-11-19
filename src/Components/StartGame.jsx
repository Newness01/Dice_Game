import React from 'react'
import DiceImg from '../assets/dice.png'
import styled from 'styled-components'
import { Button } from '../styled/Button'

const StartGame = ({ toggle }) => {
  return (
    <Container>
      <div>
        <img src={DiceImg} alt="Dice artwork" />
      </div>

      <div className="content">
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  )
}

export default StartGame

const Container = styled.div`
  max-width: 1180px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  gap: 32px;
  margin: 0 auto;
  padding: 32px;

  img {
    /* make the image scale while preserving aspect ratio */
    width: 100%;
    max-width: 649px; /* original design width */
    height: auto;
    display: block;
  }

  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .content h1 {
    /* fluid typography: min 28px, ideal based on viewport, max 96px */
    font-size: clamp(28px, 6vw, 96px);
    margin: 0;
    white-space: nowrap;
  }

  /* Small screens: stack content and image vertically */
  @media (max-width: 900px) {
    flex-direction: column;
    min-height: auto;
    padding: 24px;
    margin-top: 5rem;

    img {
      max-width: 90%;
    }

    .content h1 {
      white-space: normal;
      text-align: center;
      font-size: clamp(28px, 10vw, 56px);
    }

    .content {
      align-items: center;
    }
  }
`;
 