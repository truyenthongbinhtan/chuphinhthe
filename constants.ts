
import type { Option, CheckboxOptionType } from './types';
import React from 'react';
import { SparklesIcon, EyeIcon, SunIcon } from './components/icons';

export const GENDERS: Option[] = [
  { id: 'female', label: 'Nữ' },
  { id: 'male', label: 'Nam' },
];

export const EXPRESSIONS: Option[] = [
  { id: 'original', label: 'Như gốc' },
  { id: 'smiling', label: 'Mỉm cười' },
  { id: 'serious', label: 'Nghiêm túc' },
];

export const OUTFITS: Option[] = [
    { id: 'original-outfit', label: 'Áo như ảnh gốc' },
    { id: 'reference-photo', label: 'Ánh tham chiếu' },
    { id: 'shirt', label: 'Áo sơ mi' },
    { id: 'white-shirt', label: 'Áo sơ mi trắng' },
    { id: 'shirt-with-cavat', label: 'Áo sơ mi có cavat' },
    { id: 'polo-shirt', label: 'Áo polo' },
    { id: 'stylish-shirt', label: 'Áo kiểu' },
    { id: 't-shirt', label: 'Áo thun' },
    { id: 'vest-suit', label: 'Áo vest/Suit' },
    { id: 'office-wear', label: 'Đồ công sở' },
    { id: 'towel', label: 'Khăn quàng đỏ' },
    { id: 'ao-dai', label: 'Áo dài' },
    { id: 'patterned-ao-dai', label: 'Áo dài có màu và hoa văn' },
];

export const BEAUTIFY_OPTIONS: CheckboxOptionType[] = [
    // Fix: Replaced JSX syntax with React.createElement to avoid parsing errors in a .ts file.
    { id: 'remove-acne', label: 'Xóa mụn/đốm', icon: React.createElement(SparklesIcon) },
    { id: 'smoothen-skin', label: 'Làm mịn da' },
    // Fix: Replaced JSX syntax with React.createElement to avoid parsing errors in a .ts file.
    { id: 'brighten-skin', label: 'Sáng da nhẹ', icon: React.createElement(SunIcon) },
    // Fix: Replaced JSX syntax with React.createElement to avoid parsing errors in a .ts file.
    { id: 'remove-dark-circles', label: 'Xóa quầng thâm mắt', icon: React.createElement(EyeIcon) },
];


export const ACCESSORIES: Option[] = [
  { id: 'original-accessories', label: 'Như ảnh gốc' },
  { id: 'add-hairclip', label: 'Thêm kẹp tóc/Băng đô' },
  { id: 'add-glasses', label: 'Thêm mắt kính' },
  { id: 'remove-glasses', label: 'Xóa mắt kính' },
  { id: 'add-necklace', label: 'Thêm dây chuyền' },
  { id: 'add-earrings', label: 'Thêm bông tai' },
];

export const HAIRSTYLES: Option[] = [
  { id: 'neat', label: 'Gọn gàng' },
  { id: 'short-hair', label: 'Tóc ngắn' },
  { id: 'long-hair', label: 'Tóc dài' },
  { id: 'tied-back', label: 'Buộc sau' },
  { id: 'stylish', label: 'Thời trang' },
];

export const BACKGROUNDS: Option[] = [
  { id: 'blue', label: 'Xanh dương' },
  { id: 'white', label: 'Trắng' },
  { id: 'gray', label: 'Xám' },
];

export const PRINT_SIZES: Option[] = [
  { id: '2x3', label: '2x3' },
  { id: '3x4', label: '3x4' },
  { id: '4x6', label: '4x6' },
  { id: '3.5x4.5', label: '3.5x4.5' },
  { id: '5x5', label: '5x5' },
];