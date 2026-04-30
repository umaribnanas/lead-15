import { Field, FieldContent, FieldDescription, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "../ui/button";
import { CTAFormType, UpdateLeadType } from "@/lib/schema";
import { useState } from "react";
import z from "zod";
import { Lead } from "@/app/page";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CtaForm(){
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const router = useRouter();

    async function handleSubmit(formData: FormData){
      try{
        setErrors({});
        const { name, email, phone, platform, message } = CTAFormType.parse({
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            platform: formData.get('platform'),
            message: formData.get('message')
        });

        const data = {
            name: name,
            email: email,
            phone: phone,
            platform: platform,
            message: message
        }
        console.log(data);
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/leads`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            const result = await res.json();
            console.log(result);
        } catch (error: unknown) {
            if (error instanceof z.ZodError) {
                // const fieldErrors = error.flatten().fieldErrors;
                const fieldErrors = z.treeifyError(error)
                setErrors(fieldErrors);
            } else {
                console.error('Error submitting form:', (error as Error).message);
            }
        }
    }
    return (
        <form id="cta" className="w-sm md:w-lg max-w-md mx-auto py-8"
            action={handleSubmit}
        >
        <FieldSet>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <FieldContent>
                <Input type={'text'} name="name" placeholder="David"/>
            </FieldContent>
              {errors.name && <FieldDescription className="text-red-500">
                {errors.name[0]}
            </FieldDescription>}
          </Field>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <FieldContent>
            <Input type={'email'} name="email" placeholder="example@email.com"/>
            </FieldContent>
            {errors.email && <FieldDescription className="text-red-500">
                {errors.email[0]}
            </FieldDescription>}
          </Field>
          <Field>
            <FieldLabel>Phone</FieldLabel>
            {errors.phone && <FieldDescription className="text-red-500">
                {errors.phone[0]}
            </FieldDescription>}
            <FieldContent>
            <Input type={'tel'} name="phone" placeholder="+91 12345 67890"/>
            </FieldContent>
          </Field>
          <Field>
            <FieldLabel>Platform</FieldLabel>
            <FieldContent>
                <Select name="platform" defaultValue="Amazon">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Platform" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                    <SelectItem value="Amazon">Amazon</SelectItem>
                    <SelectItem value="Shopify">Shopify</SelectItem>
                    <SelectItem value="WordPress">WordPress</SelectItem>
                    <SelectItem value="Flipkart">Flipkart</SelectItem>
                    </SelectGroup>
                </SelectContent>
                </Select>
            </FieldContent>
            {errors.platform && <FieldDescription className="text-red-500">
                {errors.platform[0]}
            </FieldDescription>}
          </Field>
          <Field>
            <FieldLabel>Message</FieldLabel>
            <FieldContent>
                <Textarea name="message"/>
            </FieldContent>
          </Field>
          <Field>
            <Button type="submit" className="h-12">Submit</Button>
          </Field>
        </FieldSet>
      </form>
    )
}

export function EditModal({lead, setState, onUpdate}: {lead: Lead, setState: () => void, onUpdate?: () => void}){
  const [errors, setErrors] = useState<Record<string, string[]>>({});
    async function handleSubmit(formData: FormData){
      try{
        setErrors({});
        const { name, email, phone, platform, status, message } = UpdateLeadType.parse({
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            platform: formData.get('platform'),
            status: formData.get('status'),
            message: formData.get('message')
        });

        const data = {
            name: name,
            email: email,
            phone: phone,
            platform: platform,
            status: status,
            message: message
        }
        console.log(data);
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/leads/${lead.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            const result = await res.json();
            console.log(result);
            if (res.ok) {
                setState(); // Close modal
                onUpdate?.(); // Refresh leads
            }
        } catch (error: unknown) {
            if (error instanceof z.ZodError) {
                const fieldErrors = z.treeifyError(error)
                setErrors(fieldErrors);
            } else {
                console.error('Error updating lead:', (error as Error).message);
            }
        }
    }
  return (
    <form className="w-sm md:w-lg max-w-md mx-auto border border-2 p-8"
            action={handleSubmit}
        >
          <div className="flex justify-between pb-4 items-center">
            <p className="font-bold text-lg">Update Lead</p>
            <Button variant={'ghost'} size={'icon'} onClick={() => setState(false)}>
              <X size={16} color="red"/>
            </Button>
          </div>
        <FieldSet>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <FieldContent>
                <Input type={'text'} name="name" placeholder="David" defaultValue={lead.name}/>
            </FieldContent>
              {errors.name && <FieldDescription className="text-red-500">
                {errors.name[0]}
            </FieldDescription>}
          </Field>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <FieldContent>
            <Input type={'email'} name="email" placeholder="example@email.com" defaultValue={lead.email}/>
            </FieldContent>
            {errors.email && <FieldDescription className="text-red-500">
                {errors.email[0]}
            </FieldDescription>}
          </Field>
          <Field>
            <FieldLabel>Phone</FieldLabel>
            {errors.phone && <FieldDescription className="text-red-500">
                {errors.phone[0]}
            </FieldDescription>}
            <FieldContent>
            <Input type={'tel'} name="phone" placeholder="+91 12345 67890" defaultValue={lead.phone}/>
            </FieldContent>
          </Field>
          <Field>
            <FieldLabel>Platform</FieldLabel>
            <FieldContent>
                <Select name="platform" defaultValue={lead.platform}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Platform" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                    <SelectItem value="Amazon">Amazon</SelectItem>
                    <SelectItem value="Shopify">Shopify</SelectItem>
                    <SelectItem value="WordPress">WordPress</SelectItem>
                    <SelectItem value="Flipkart">Flipkart</SelectItem>
                    </SelectGroup>
                </SelectContent>
                </Select>
            </FieldContent>
            {errors.platform && <FieldDescription className="text-red-500">
                {errors.platform[0]}
            </FieldDescription>}
          </Field>
          <Field>
            <FieldLabel>Status</FieldLabel>
            <FieldContent>
                <Select name="status" defaultValue={lead.status}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Set Status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="Contacted">Contacted</SelectItem>
                    <SelectItem value="Converted">Converted</SelectItem>
                    <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectGroup>
                </SelectContent>
                </Select>
            </FieldContent>
            {errors.status && <FieldDescription className="text-red-500">
                {errors.status[0]}
            </FieldDescription>}
          </Field>
          <Field>
            <FieldLabel>Message</FieldLabel>
            <FieldContent>
                <Textarea name="message" defaultValue={lead.message}/>
            </FieldContent>
          </Field>
          <Field>
            <Button type="submit" className="h-12">Submit</Button>
          </Field>
        </FieldSet>
      </form>
  )
}