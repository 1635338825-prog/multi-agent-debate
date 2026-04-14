"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { cn } from "@/lib/utils"

// 简化版Select组件（不依赖radix-ui）
export interface SelectProps {
  value?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
}

export function Select({ value, onValueChange, children }: SelectProps) {
  return <div className="relative">{children}</div>
}

export interface SelectTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      <svg
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 opacity-50"
      >
        <path
          d="M4.93179 5.43179C4.68361 5.18361 4.31639 5.18361 4.06821 5.43179C3.82002 5.67998 3.82002 6.0472 4.06821 6.29538L6.93179 9.15896C7.17998 9.40715 7.5472 9.40715 7.79538 9.15896L10.659 6.29538C10.9072 6.0472 10.9072 5.67998 10.659 5.43179C10.4108 5.18361 10.0436 5.18361 9.79538 5.43179L7.36309 7.86409L4.93179 5.43179Z"
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
        ></path>
      </svg>
    </button>
  )
)
SelectTrigger.displayName = "SelectTrigger"

export interface SelectValueProps {
  placeholder?: string
}

export function SelectValue({ placeholder }: SelectValueProps) {
  return <span className="text-muted-foreground">{placeholder}</span>
}

export interface SelectContentProps {
  children: React.ReactNode
  position?: "popper" | "item-aligned"
  className?: string
}

export function SelectContent({ children, className }: SelectContentProps) {
  return (
    <div
      className={cn(
        "absolute top-full mt-1 w-full rounded-md border bg-popover p-1 text-popover-foreground shadow-md z-50",
        className
      )}
    >
      {children}
    </div>
  )
}

export interface SelectItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  children: React.ReactNode
}

export const SelectItem = React.forwardRef<HTMLButtonElement, SelectItemProps>(
  ({ className, value, children, onClick, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground hover:bg-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      onClick={(e) => {
        onClick?.(e)
        // 触发父级的onValueChange
        const select = e.currentTarget.closest('[data-select-root]')
        if (select) {
          const changeHandler = (select as any).onValueChange
          if (changeHandler) changeHandler(value)
        }
      }}
      data-value={value}
      {...props}
    >
      {children}
    </button>
  )
)
SelectItem.displayName = "SelectItem"