'use client';

import React from 'react';
import clsx from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'highlighted';
  padding?: 'sm' | 'md' | 'lg';
}

/**
 * Card Component
 * - 通用卡片容器
 * - 支持不同的样式变体
 * - 一致的间距管理
 */
export default function Card({
  children,
  variant = 'default',
  padding = 'md',
  className,
  ...props
}: CardProps) {
  const variantStyles = {
    default: 'bg-white border border-stone-200',
    highlighted: 'bg-amber-50/50 border border-amber-200/50',
  };

  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={clsx(
        'rounded-2xl shadow-sm transition-shadow hover:shadow-md',
        variantStyles[variant],
        paddingStyles[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
