
import type { ReactNode } from 'react';

export type Option = {
  id: string;
  label: string;
};

export type CheckboxOptionType = {
  id: string;
  label: string;
  // Fix: Changed type from JSX.Element to ReactNode to resolve namespace error.
  icon?: ReactNode;
};

export interface CustomizationState {
  gender: string;
  expression: string;
  keepFace: boolean;
  cropToStandard: boolean;
  outfit: string;
  beautify: { [key: string]: boolean };
  accessories: string;
  hairstyle: string;
  background: string;
  printSize: string;
}