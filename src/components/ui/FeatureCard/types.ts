import { ComponentProps, ReactNode } from 'react';

export interface FeatureCardContextValue {
  titleId: string;
  descriptionId: string;
}

export interface FeatureCardProps extends ComponentProps<'li'> {
  className?: string;
  index?: number;
}

export interface FeatureCardContentProps extends ComponentProps<'div'> {
  children: ReactNode;
}

export interface FeatureCardTitleProps extends ComponentProps<'h3'> {
  children: ReactNode;
}

export interface FeatureCardImageWrapperProps extends ComponentProps<'div'> {
  className?: string;
  children: ReactNode;
}

export interface FeatureCardDescriptionProps extends ComponentProps<'p'> {
  children: ReactNode;
}