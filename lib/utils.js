import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}


//todo-->

// This code snippet defines a utility function cn that combines the functionalities of clsx and tailwind-merge. Here's how it works:
// 1. clsx: A utility function used to conditionally join class names based on the truthiness of its arguments. It allows you to dynamically build a list of class names, for example, adding classes only if certain conditions are met.
// 2. tailwind-merge: This utility merges conflicting Tailwind CSS classes, ensuring that the most specific or valid class is used when there are conflicts (e.g., text-red-500 and text-blue-500 both being applied).
