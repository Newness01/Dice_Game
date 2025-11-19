
import styled from 'styled-components'


const RoleDice = ({roleDice, currentDice}) => {
  

  

  return (
    <DiceContainer>
      <div className="dice" onClick={roleDice}>
        {/* images in `public/dice` are served from `/dice/...` */}
        <img src={`/dice/dice_${currentDice}.png`} alt= 'dice 1' />
      </div>
      <p>Click on Dice to roll</p>
    </DiceContainer>
  )
}

export default RoleDice


const DiceContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 48px;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  .dice {
    cursor: pointer;
    /* keep the clickable area from growing too large on desktop */
    max-width: 320px;
    width: 100%;
    display: flex;
    justify-content: center;
  }

  img {
    width: 100%;
    max-width: 320px;
    height: auto;
    display: block;
  }

  p {
    font-size: clamp(16px, 3vw, 24px);
    margin: 0;
  }
`;
