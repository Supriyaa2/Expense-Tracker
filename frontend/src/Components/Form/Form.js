import React, { useState } from 'react'
import styled from 'styled-components'
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css";
import { useGlobalContext } from '../../context/globalContext';
import Button from '../Button/Button';
import { plus } from '../../utils/Icons';

function Form() {
    const { addIncome, error, setError } = useGlobalContext();
    const [inputState, setInputState] = useState({
        title: '',
        amount: '',
        date: '',
        category: '',
        description: '',
    })

    const { title, amount, date, category, description } = inputState;

    const handleInput = name => e => {
        setInputState({...inputState, [name]: e.target.value})
        setError('')
    }

    const handleSubmit = e => {
        e.preventDefault()
        addIncome(inputState)
        setInputState({
            title: '',
            amount: '',
            date: '',
            category: '',
            description: '',
        })
    }

    return (
        <FormStyled onSubmit={handleSubmit}>
            <h2 className="form-title">Add Income</h2>

            {error && <p className='error'>{error}</p>}

            <div className="input-control">
                <label>Title</label>
                <input 
                    type="text" 
                    value={title}
                    name="title" 
                    placeholder="Salary Title"
                    onChange={handleInput('title')}
                />
            </div>

            <div className="input-control">
                <label>Amount</label>
                <input 
                    value={amount}  
                    type="text" 
                    name="amount" 
                    placeholder="Salary Amount"
                    onChange={handleInput('amount')} 
                />
            </div>

            <div className="input-control">
                <label>Date</label>
                <DatePicker 
                    id='date'
                    placeholderText='Enter A Date'
                    selected={date}
                    dateFormat="dd/MM/yyyy"
                    onChange={(date) => {
                        setInputState({...inputState, date: date})
                    }}
                />
            </div>

            <div className="input-control">
                <label>Category</label>
                <select 
                    required 
                    value={category} 
                    name="category" 
                    id="category" 
                    onChange={handleInput('category')}
                >
                    <option value="" disabled>Select Option</option>
                    <option value="salary">Salary</option>
                    <option value="freelancing">Freelancing</option>
                    <option value="investments">Investments</option>
                    <option value="stocks">Stocks</option>
                    <option value="bitcoin">Bitcoin</option>
                    <option value="bank">Bank Transfer</option>  
                    <option value="youtube">Youtube</option>  
                    <option value="other">Other</option>  
                </select>
            </div>

            <div className="input-control">
                <label>Description</label>
                <textarea 
                    name="description" 
                    value={description} 
                    placeholder="Add A Reference"
                    rows="4"
                    onChange={handleInput('description')}
                />
            </div>

            <div className="submit-btn">
                <Button 
                    name="Add Income"
                    icon={plus}
                    bPad=".9rem 1.8rem"
                    bRad="14px"
                    bg="var(--color-accent)"
                    color="#fff"
                />
            </div>
        </FormStyled>
    )
}

const FormStyled = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
    padding: 25px;
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.6);
    box-shadow: 0 4px 18px rgba(0,0,0,0.08);

    .form-title{
        text-align: center;
        font-size: 24px;
        font-weight: 700;
        color: #222260;
        margin-bottom: .5rem;
    }

    label{
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 4px;
        color: #333;
    }

    .input-control{
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    input, textarea, select{
        font-family: inherit;
        font-size: 15px;
        outline: none;
        border: 1px solid #ccc;
        padding: 12px;
        border-radius: 10px;
        background: #fff;
        resize: none;
        color: #333;

        &::placeholder{
            color: #999;
        }
    }

    .react-datepicker-wrapper{
        width: 100%;
    }

    .error{
        background: #ffe1e1;
        color: #c0392b;
        padding: 10px;
        border-radius: 10px;
        text-align: center;
        font-size: 14px;
    }

    .submit-btn{
        margin-top: 10px;
        display: flex;
        justify-content: center;

        button{
            box-shadow: 0 4px 15px rgba(0,0,0,0.12);

            &:hover{
                background: var(--color-green) !important;
            }
        }
    }
`;

export default Form;
