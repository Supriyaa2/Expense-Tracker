import React from "react";
import styled from "styled-components";

const Search = ({ value, onChange, placeholder }) => {
  return (
    <Wrap>
      <span className="icon">🔍</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </Wrap>
  );
};

const Wrap = styled.div`
  position: relative;
  margin-bottom: 16px;

  .icon{
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    opacity: .6;
    pointer-events: none;
  }

  input{
    width: 100%;
    padding: 12px 14px 12px 36px;
    border-radius: 12px;
    border: 1px solid #ccc;
    font-size: 15px;
    outline: none;

    &:focus{
      border-color: var(--color-green);
    }
  }
`;

export default Search;
