'use client'
import CtaForm, { EditModal } from "@/components/custom/cta-form";
import Navigation from "@/components/custom/navigation";
import ServicesSection from "@/components/custom/services";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem } from "@/components/ui/select";
import { Trash2 } from "lucide-react";

import Link from "next/link";
import { useEffect, useState } from "react";

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  platform: string;
  status: string;
  message: string;
}

export default function Home() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | undefined>(undefined);
  const [query, setQuery] = useState("");
  const [editModal, setEditModal] = useState<boolean>(false);

  function handlePlatformChange(platform: string) {
    if (platform) {
      setQuery(platform);
      console.log("Platform filter: ", platform);
    } else {
      setQuery("");
    }
  }

  useEffect(() => {
    refreshLeads();
  }, [query]);

  function handleUpdate(id: number){
    setEditModal(true);
    const sL = leads.find(lead => lead.id === id)
    setSelectedLead(sL);
  }

  async function refreshLeads() {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/leads${query ? `?platform=${query}` : ""}`);
      const data = await res.json();
      console.log(data);
      setLeads(data.data);
    } catch (error) {
      console.error("Error fetching leads:", error);
    }
  }

  async function handleDelete(id: number) {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/leads/${id}`, {
        method: "DELETE",
      });
      refreshLeads();
    } catch (error) {
      console.error("Error deleting lead:", error);
    }
  }

  return (
    <div className="flex flex-col">
      <header className="flex mx-auto container flex-col">
      {/* Navigation */}
      <Navigation />
      </header>
      {/* Hero */}
      <section className="flex w-screen flex-col text-center justify-center gap-4 bg-amber-200 max-h-72 h-72">
        <p className="font-bold text-4xl">Need to kickstart your website?</p>
        <p>Get a custom website made with Wordpress or Shopify</p>
        <Button className="max-w-24 mx-auto" asChild>
          <Link href={'#form'}>Get Started</Link></Button>
      </section>

      <div className="flex flex-col container">
      {/* Services */}
      <ServicesSection />

      {/* CTA FORM */}
      <div className="flex flex-col my-16 justify-center">
        <p className="mx-auto text-2xl font-bold">Contact us</p>
        <CtaForm />
      </div>
      </div>

      <div className="flex flex-col gap-4 p-4">
        <p className="text-xl font-bold">Recent Leads</p>
        <Select onValueChange={handlePlatformChange}>
          <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Platform" />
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
        {leads.length > 0 ? (
          <div className="grid gap-3">
            {leads.map(lead => (
              <div key={lead.id} className="border flex justify-between p-4 rounded" onClick={() => handleUpdate(lead.id)}>
                <div>
                  <p className="font-bold">{lead.name}</p>
                  <p className="text-sm text-gray-600">{lead.email}</p>
                  <p className="text-sm text-gray-600">{lead.phone}</p>
                  <p className="text-sm"><span className="font-semibold">Platform:</span> {lead.platform}</p>
                </div>
                <Button variant="ghost" className="ml-auto" onClick={() => handleDelete(lead.id)}>
                <Trash2 size={16} color="red" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No leads found</p>
        )}
      </div>

      {/* Edit Modal */}
      {(editModal && selectedLead) && <EditModal lead={selectedLead} setState={() => setEditModal(false)} onUpdate={refreshLeads} />}

      {/* FOOTER */}
      <footer className="flex bg-muted/30 flex-col md:flex-row gap-4 px-8 justify-between md:items-center py-4">
        <p className="font-bold text-xl text-amber-600">Seller Rocket</p>
        <span>
        <p className="text-xs text-muted-foreground">Email</p>
        <p className="text-sm">contact@sellerrocket.com</p>
        </span>
        <span>
        <p className="text-xs text-muted-foreground">Phone</p>
        <p className="text-sm">+91 12345 67890</p>
        </span>
      </footer>
    </div>
  );
}