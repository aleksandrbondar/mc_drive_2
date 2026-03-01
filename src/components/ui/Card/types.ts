import { ComponentProps, ReactNode } from 'react';

export interface CardContextValue {
  titleId: string;
  descriptionId: string;
}

export interface CardProps extends ComponentProps<'li'> {
  className?: string;
  index?: number;
}

export interface CardContentProps extends ComponentProps<'div'> {
  children: ReactNode;
}

export interface CardTitleProps extends ComponentProps<'h3'> {
  children: ReactNode;
}

export interface CardImageWrapperProps extends ComponentProps<'div'> {
  className?: string;
  children: ReactNode;
}

export interface CardDescriptionProps extends ComponentProps<'p'> {
  children: ReactNode;
}