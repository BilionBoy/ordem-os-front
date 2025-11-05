"use client"

import { useState } from "react"
import { LayoutPrincipal } from "@/components/layout-principal"
import Painel from "@/components/painel"
import Kanban from "@/components/kanban"
import ListaOrdens from "@/components/lista-ordens"
import ListaTecnicos from "@/components/lista-tecnicos"
import ListaClientes from "@/components/lista-clientes"
import DetalheOrdem from "@/components/detalhe-ordem"

type TipoVista = "painel" | "kanban" | "ordens" | "detalhe" | "tecnicos" | "clientes" | "configuracoes"

export default function Inicio() {
  const [vistaAtual, setVistaAtual] = useState<TipoVista>("painel")
  const [ordemSelecionada, setOrdemSelecionada] = useState<string>("os-001")

  const handleVerOrdem = (ordemId: string) => {
    setOrdemSelecionada(ordemId)
    setVistaAtual("detalhe")
  }

  const handleVoltar = () => {
    setVistaAtual("ordens")
  }

  return (
    <LayoutPrincipal currentView={vistaAtual} onViewChange={(view) => setVistaAtual(view as TipoVista)}>
      {vistaAtual === "painel" && <Painel />}
      {vistaAtual === "kanban" && <Kanban />}
      {vistaAtual === "ordens" && <ListaOrdens />}
      {vistaAtual === "detalhe" && <DetalheOrdem ordemId={ordemSelecionada} onVoltar={handleVoltar} />}
      {vistaAtual === "tecnicos" && <ListaTecnicos />}
      {vistaAtual === "clientes" && <ListaClientes />}
      {vistaAtual === "configuracoes" && (
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">Configurações</h1>
          <p className="text-muted-foreground">Tela de configurações em desenvolvimento</p>
        </div>
      )}
    </LayoutPrincipal>
  )
}
