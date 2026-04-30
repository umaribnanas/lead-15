'use client'

import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navigation(){
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className="w-full py-4 flex items-center justify-between relative">
          {!isMobile ? (
            <>
            <p className="font-bold text-xl text-amber-600">Seller Rocket</p>
            <ul className="flex gap-2 justify-between">
              <Button variant={'ghost'} asChild>
                <Link href={'/'}>Home</Link>
              </Button>
              <Button variant={'ghost'} asChild>
                <Link href={'#services'}>Services</Link>
              </Button>
              <Button variant={'ghost'} asChild>
                <Link href={'#cta'}>Contact</Link>
              </Button>
            </ul></>) : (<>
              <p className="font-bold text-xl text-amber-600">Seller Rocket</p>
              {isOpen && <ul className="flex flex-col absolute top-full left-0 w-full bg-white border border-gray-200 shadow-lg z-50 gap-2 p-4">
              <Button variant={'ghost'} asChild>
                <Link href={'/'}>Home</Link>
              </Button>
              <Button variant={'ghost'} asChild>
                <Link href={'#services'}>Services</Link>
              </Button>
              <Button variant={'ghost'} asChild>
                <Link href={'#cta'}>Contact</Link>
              </Button>
            </ul>}
            <Button variant={'ghost'} onClick={() => setIsOpen(prev => !prev)}>{isOpen ? <X size={16}/> : <Menu size={16}/>} </Button>
            </>)}
            
      </nav>
    );
}