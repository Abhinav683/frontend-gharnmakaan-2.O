import { z } from "zod";

const positiveNumericString = (label) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .refine((v) => /^\d+(\.\d+)?$/.test(v) && Number(v) > 0, `Enter a valid ${label.toLowerCase()}`);

const optionalNumericString = z
  .string()
  .trim()
  .optional()
  .refine((v) => !v || /^\d+(\.\d+)?$/.test(v), "Must be a valid number");

export const propertySchema = z.object({
  // Step 1: Basic Info
  intent: z.enum(["sell", "rent", "pg", "commercial", "plots"], {
    required_error: "Select what you want to do",
  }),
  propertyType: z.string().min(1, "Select a property type"),
  city: z.string().trim().min(2, "Enter a valid city"),
  locality: z.string().trim().min(2, "Enter locality or project name"),
  postedBy: z.string().min(1, "Select who is posting"),
  ownerName: z.string().trim().min(2, "Enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),

  // Step 2: Property Details
  bhk: z.string().optional(),
  bathrooms: z.string().optional(),
  balconies: z.string().optional(),
  area: positiveNumericString("Area"),
  price: positiveNumericString("Price / Rent"),
  securityDeposit: optionalNumericString,
  maintenance: optionalNumericString,
  negotiable: z.boolean().default(false),
  furnishing: z.string().optional(),
  possession: z.string().min(1, "Select possession / availability status"),
  floorNo: optionalNumericString,
  totalFloors: optionalNumericString,
  facing: z.string().optional(),
  parking: z.string().optional(),
  preferredTenant: z.string().optional(),
  amenities: z.array(z.string()).default([]),
  description: z
    .string()
    .trim()
    .min(20, "Add at least 20 characters describing the property")
    .max(1000, "Description cannot exceed 1000 characters"),
  reraVerified: z.boolean().default(false),
});

export const STEP_1_FIELDS = [
  "intent",
  "propertyType",
  "city",
  "locality",
  "postedBy",
  "ownerName",
  "phone",
];

export const defaultPropertyValues = {
  intent: "sell",
  propertyType: "",
  city: "",
  locality: "",
  postedBy: "Owner",
  ownerName: "",
  phone: "",
  bhk: "2 BHK",
  bathrooms: "2",
  balconies: "1",
  area: "",
  price: "",
  securityDeposit: "",
  maintenance: "",
  negotiable: true,
  furnishing: "Semi-Furnished",
  possession: "Ready to Move",
  floorNo: "",
  totalFloors: "",
  facing: "East",
  parking: "1 Car Parking",
  preferredTenant: "Anyone",
  amenities: [],
  description: "",
  reraVerified: false,
};