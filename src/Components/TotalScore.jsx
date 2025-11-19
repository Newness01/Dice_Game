import React from 'react'
import styled from 'styled-components'

const TotalScore = ({score}) => {
  return (
    <ScoreContainer>
        <h1>{score}</h1>
        <p>Total Score</p>
    </ScoreContainer>
  )
}

export default TotalScore

const ScoreContainer = styled.div`
  max-width: 220px;
  width: 100%;
  text-align: center;
  padding: 8px;

  h1 {
    /* fluid big number */
    font-size: clamp(40px, 10vw, 100px);
    line-height: 1;
    margin: 0;
  }

  p {
    font-size: clamp(14px, 3vw, 24px);
    font-weight: 500;
    margin: 8px 0 0 0;
  }
`;