import React from 'react'
import styled from 'styled-components'
import { dateFormat } from '../../utils/dateFormat';
import {
    bitcoin, book, calender, card, clothing,
    comment, food, freelance, medical, money,
    piggy, stocks, takeaway, trash, tv, users, yt
} from '../../utils/Icons';
import Button from '../Button/Button';

function IncomeItem({
    id,
    title,
    amount,
    date,
    category,
    description,
    deleteItem,
    indicatorColor,
    type
}) {

    // ✅ SAFE CATEGORY ICON (UNCHANGED LOGIC)
    const categoryIcon = () => {
        const safeCategory = category?.toLowerCase();

        switch (safeCategory) {
            case 'salary': return money;
            case 'freelancing': return freelance;
            case 'investments': return stocks;
            case 'stocks': return users;
            case 'bitcoin': return bitcoin;
            case 'bank': return card;
            case 'youtube': return yt;
            case 'other': return piggy;
            default: return piggy;
        }
    };

    const expenseCatIcon = () => {
        const safeCategory = category?.toLowerCase();

        switch (safeCategory) {
            case 'education': return book;
            case 'groceries': return food;
            case 'health': return medical;
            case 'subscriptions': return tv;
            case 'takeaways': return takeaway;
            case 'clothing': return clothing;
            case 'travelling': return freelance;
            case 'other': return piggy;
            default: return piggy;
        }
    };

    // ✅ NEW: SAFE DELETE HANDLER (THIS FIXES YOUR BUG)
    const handleDelete = () => {
        if (!id) {
            console.error("❌ Delete failed: Expense ID is missing");
            return;
        }
        deleteItem(id);
    };

    return (
        <IncomeItemStyled indicator={indicatorColor}>
            <div className="icon">
                {type === 'expense' ? expenseCatIcon() : categoryIcon()}
            </div>

            <div className="content">
                <h5>{title}</h5>

                <div className="inner-content">
                    <div className="text">
                        <p>₹ {amount}</p>
                        <p>{calender} {dateFormat(date)}</p>
                        {description && (
                            <p>{comment} {description}</p>
                        )}
                    </div>

                    <div className="btn-con">
                        <Button
                            icon={trash}
                            bPad="0.8rem"
                            bRad="50%"
                            bg="var(--primary-color)"
                            color="#fff"
                            iColor="#fff"
                            hColor="var(--color-green)"
                            onClick={handleDelete}   
                        />
                    </div>
                </div>
            </div>
        </IncomeItemStyled>
    );
}

const IncomeItemStyled = styled.div`
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.6);
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.06);
    border-radius: 18px;
    padding: 1rem 1.2rem;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
    color: #222260;

    .icon{
        width: 60px;
        height: 60px;
        border-radius: 14px;
        background: rgba(255,255,255,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid rgba(255,255,255,0.8);

        i{
            font-size: 2rem;
        }
    }

    .content{
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: .4rem;

        h5{
            font-size: 1.2rem;
            padding-left: 1.4rem;
            position: relative;
            font-weight: 600;

            &::before{
                content: '';
                position: absolute;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
                width: .6rem;
                height: .6rem;
                border-radius: 50%;
                background: ${props => props.indicator};
            }
        }

        .inner-content{
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;

            .text{
                display: flex;
                align-items: center;
                gap: 1.2rem;
                flex-wrap: wrap;

                p{
                    display: flex;
                    align-items: center;
                    gap: .4rem;
                    font-size: 0.9rem;
                    color: var(--primary-color);
                    opacity: 0.85;
                }
            }
        }
    }
`;

export default IncomeItem;
