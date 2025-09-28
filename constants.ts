// Fix: Added content for constants.ts to define constants and initial data.
import { GlossaryItem } from './types';

export const ADMIN_USERNAME = 'sagar';
export const DEFAULT_ADMIN_PASSWORD = '123';
export const ADMIN_PASSWORD_KEY = 'adminPassword';


export const INITIAL_CATEGORIES: string[] = [
  'Fruits',
  'Bakery',
  'Dairy & Eggs',
  'Vegetables',
];

export const INITIAL_ITEMS: GlossaryItem[] = [
  {
    id: '1',
    name: 'Organic Apples',
    description: 'Crisp and juicy organic apples, perfect for a healthy snack.',
    price: 3.99,
    stock: 50,
    imageURL: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    category: 'Fruits',
  },
  {
    id: '2',
    name: 'Whole Wheat Bread',
    description: 'Freshly baked whole wheat bread, rich in fiber and nutrients.',
    price: 4.50,
    stock: 30,
    imageURL: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    category: 'Bakery',
  },
  {
    id: '3',
    name: 'Free-Range Eggs',
    description: 'A dozen large brown free-range eggs from happy chickens.',
    price: 5.25,
    stock: 100,
    imageURL: 'https://images.unsplash.com/photo-1516448624628-6e52ef1e2b14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
    category: 'Dairy & Eggs',
  },
  {
    id: '4',
    name: 'Almond Milk',
    description: 'Unsweetened almond milk, a great dairy-free alternative.',
    price: 3.75,
    stock: 40,
    imageURL: 'https://images.unsplash.com/photo-1603795503433-7c805a54a01c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
    category: 'Dairy & Eggs',
  },
  {
    id: '5',
    name: 'Organic Spinach',
    description: 'Fresh organic spinach, packed with vitamins and minerals.',
    price: 2.99,
    stock: 60,
    imageURL: 'https://images.unsplash.com/photo-1576045057995-568f588f21fb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    category: 'Vegetables',
  },
  {
    id: '6',
    name: 'Avocado',
    description: 'Creamy and delicious avocados, perfect for toast or salads.',
    price: 1.99,
    stock: 80,
    imageURL: 'https://images.unsplash.com/photo-1587915598582-c618174aff96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    category: 'Fruits',
  }
];