import React from 'react';

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  client?: string;
  year?: string;
  description?: string;
  fullImages?: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
}
