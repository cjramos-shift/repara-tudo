'use client'

import { redirect } from 'next/dist/server/api-utils'
import { useState } from 'react'

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white">
      <nav aria-label="Global" className="grid lg:grid-cols-3 sm:grid-cols-1 mx-auto flex items-center justify-between p-6 lg:px-8">
        <div className="flex">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">Repara Tudo</span>
                <img
              alt=""
              src="https://srv655363.hstgr.cloud/images/icon/Logo.png"
              className="h-14 w-auto"
            />
          </a>
        </div>
        <div className="grid lg:grid-cols-4 lg:p-5 text-center sm:grid-cols-1 sm:flex-col sm:items-center sm:gap-6 sm:py-4">
          <a className="text-yellow-down-border" href="/">Início</a>
          <a className="text-yellow-down-border" href="#comoSolicitar">Ajuda</a>
          <a className="text-yellow-down-border" href="#servicos">Serviços</a>
          <a className="text-yellow-down-border" href="/about">Sobre</a>
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <button type="button" className="hover:blue-button rounded-md p-2 yellow-button">
            Solicitar Orçamento
          </button>
        </div>
      </nav>
    </header>
  )
}