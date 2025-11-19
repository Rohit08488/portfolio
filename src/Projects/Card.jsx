import React from 'react';
import styled from 'styled-components';
import jobportalImage from '../images/jobportal.png';
import portfolioImage from '../images/jobportal0.png';
export const Card = () => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="first-content">
          <span><img src={portfolioImage} alt="Portfolio" /></span>
        </div>
        <div className="second-content">
          <span><img src={jobportalImage} alt="Job Portal" /></span>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
    width: 100%; /* Full width or set a specific width like 600px */
    max-width: 600px;
    height: 287px; /* Adjust height to match image aspect ratio */
    background: rgb(103, 225, 255);
    transition: all 0.4s;
    border-radius: 10px;
    box-shadow: 0px 0px 10px 5px rgba(0, 0, 0, 0.705);
    font-size: 30px;
    font-weight: 900;
    margin-left: auto; /* Push card to the right */
    margin-right: 0;
    overflow: hidden;
  }

  .card:hover {
    border-radius: 15px;
    cursor: pointer;
    transform: scale(1.05);
    box-shadow: 0px 0px 15px 7px rgba(0, 0, 0, 0.705);
    background: rgb(103, 151, 255);
  }

  .first-content,
  .second-content {
    height: 100%;
    width: 100%;
    transition: all 0.4s;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 15px;
  }

  .first-content img,
  .second-content img {
    width: 100%;
    height: 100%;
    object-fit: cover; /* Ensures image fills the card nicely */
    border-radius: 10px;
  }

  .card:hover .first-content {
    height: 0;
    opacity: 0;
  }

  .second-content {
    opacity: 0;
    font-size: 0px;
    transform: rotate(90deg) scale(-1);
  }

  .card:hover .second-content {
    opacity: 1;
    font-size: 1.8rem;
    transform: rotate(0deg);
  }
    @media (max-width: 768px) {
  .card {
    max-width: 100%;
    aspect-ratio: 16 / 9;
    height: auto;
    transform: scale(1); /* prevent hover from overflowing */
  }

  .first-content img,
  .second-content img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    max-width: 100%;
    max-height: 100%;
  }
}
`;

