import {
  bitcoin, book, card, circle, clothing,
  food, freelance, medical, money,
  piggy, stocks, takeaway, tv, users, yt
} from './Icons';

export const getCategoryIcon = (category, type = 'income') => {
  const safeCategory = category?.toLowerCase();

  if (type === 'expense') {
    switch (safeCategory) {
      case 'education': return book;
      case 'groceries': return food;
      case 'health': return medical;
      case 'subscriptions': return tv;
      case 'takeaways': return takeaway;
      case 'clothing': return clothing;
      case 'travelling': return freelance;
      default: return circle;
    }
  }

  // income / recurring / investment
  switch (safeCategory) {
    case 'salary': return money;
    case 'freelancing': return freelance;
    case 'investments': return stocks;
    case 'stocks': return users;
    case 'bitcoin': return bitcoin;
    case 'bank': return card;
    case 'youtube': return yt;
    default: return piggy;
  }
};
