import React from 'react';

export interface LeadFormData {
  name: string;
  phone: string;
  businessType: string;
}

export type Language = 'uz' | 'en' | 'ru';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

export interface TestimonialProps {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export type Theme = 'light' | 'dark';