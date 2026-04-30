import z from "zod";

export const CTAFormType = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be at most 15 digits"),
    platform: z.enum(['Amazon', 'Shopify', 'WordPress', 'Flipkart'], "Invalid platform"),
    status: z.enum(['New', 'Contacted', 'Converted', 'Rejected'], "Invalid Status").optional(),
    message: z.string().optional(),
});

export const UpdateLeadType = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be at most 15 digits"),
    platform: z.enum(['Amazon', 'Shopify', 'WordPress', 'Flipkart'], "Invalid platform"),
    status: z.enum(['New', 'Contacted', 'Converted', 'Rejected'], "Invalid status"),
    message: z.string().optional(),
});