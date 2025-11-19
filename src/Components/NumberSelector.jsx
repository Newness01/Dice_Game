import React from 'react'
import { useState } from 'react';
import styled from 'styled-components'

const NumberSelector = ({ setError, error, selectedNumber, setSelectedNumber }) => {
  const arrNumber = [1, 2, 3, 4, 5, 6]

  const NumberSelectorHandler = (value) => {
    setSelectedNumber(value)
    setError('')
  }

  return (
    <NumberSelectorContainer>
      <p className="error">{error}</p>
      <div className="flex">
        {arrNumber.map((value, i) => (
          <Box
            $isSelected={value === selectedNumber}
            key={i}
            onClick={() => NumberSelectorHandler(value)}
          >
            {value}
          </Box>
        ))}
      </div>
      <p>Select Number</p>
    </NumberSelectorContainer>
  )
}

export default NumberSelector;

const NumberSelectorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;

  .flex {
    display: flex;
    gap: 16px;
    flex-wrap: wrap; /* allow boxes to wrap on small screens */
    justify-content: center;
    margin-right: 4px;
  }

  p {
    font-size: 1.125rem; /* ~18px */
    font-weight: 700;
    margin: 0;
  }

  .error {
    color: red;
    width: 100%;
    text-align: center;
  }

  @media (max-width: 600px) {
    align-items: center;
  }
`;

const Box = styled.div`
  height: clamp(48px, 10vw, 72px);
  width: clamp(48px, 10vw, 72px);
  min-width: 48px;
  border: 1px solid black;
  display: grid;
  place-items: center;
  font-size: clamp(16px, 4vw, 24px);
  font-weight: 700;
  background-color: ${(props) => (props.$isSelected ? 'black' : 'white')};
  color: ${(props) => (!props.$isSelected ? 'black' : 'white')};
  cursor: pointer;
  user-select: none;
`;