export interface Package {
  id: number;
  name: string;
  coins: string;
  price: number;
  discount: string;
  cashback: string;
  popular?: boolean;
}

export const packages: Package[] = [
  { id: 1, name: 'Starter Pack', coins: '10K Coins', price: 450, discount: '5% OFF', cashback: '₹25 Cashback' },
  { id: 2, name: 'Bronze Pack', coins: '25K Coins', price: 750, discount: '8% OFF', cashback: '₹50 Cashback' },
  { id: 3, name: 'Silver Pack', coins: '50K Coins', price: 1100, discount: '10% OFF', cashback: '₹100 Cashback', popular: true },
  { id: 4, name: 'Gold Pack', coins: '75K Coins', price: 1600, discount: '12% OFF', cashback: '₹150 Cashback' },
  { id: 5, name: 'Platinum Pack', coins: '100K Coins', price: 2050, discount: '15% OFF', cashback: '₹200 Cashback' },
  { id: 6, name: 'Diamond Pack', coins: '250K Coins', price: 3900, discount: '18% OFF', cashback: '₹400 Cashback', popular: true },
  { id: 7, name: 'Legend Pack', coins: '500K Coins', price: 6500, discount: '20% OFF', cashback: '₹700 Cashback' },
];

export const livePurchases = [
  { name: 'Aman', avatar: '🎮', coins: '100K Coins', price: '₹2,050' },
  { name: 'Rahul', avatar: '🕹️', coins: '50K Coins', price: '₹1,100' },
  { name: 'Rohit', avatar: '⚡', coins: '250K Coins', price: '₹3,900' },
  { name: 'Vikas', avatar: '🎯', coins: '10K Coins', price: '₹450' },
  { name: 'Priya', avatar: '✨', coins: '75K Coins', price: '₹1,600' },
  { name: 'Arjun', avatar: '🏆', coins: '500K Coins', price: '₹6,500' },
  { name: 'Sachin', avatar: '💎', coins: '25K Coins', price: '₹750' },
  { name: 'Neha', avatar: '🌟', coins: '100K Coins', price: '₹2,050' },
  { name: 'Deepak', avatar: '🎲', coins: '50K Coins', price: '₹1,100' },
  { name: 'Kavya', avatar: '🔥', coins: '250K Coins', price: '₹3,900' },
];
