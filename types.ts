import React from 'react';

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.ReactNode;
}