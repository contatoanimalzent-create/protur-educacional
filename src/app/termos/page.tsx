import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { ATUALIZADO_EM, ORGANIZADOR } from "@/lib/organizador";

export const metadata: Metadata = {
  title: "Termos de uso | Protur Educacional",
  description: "Regras do site e da inscrição no Protur Educacional.",
};

export default function TermosPage() {
  return (
    <LegalPage titulo="Termos de uso e inscrição">
      <h2>1. Quem realiza</h2>
      <p>
        O Protur Educacional é realizado pelo {ORGANIZADOR.razaoSocial}, CNPJ {ORGANIZADOR.cnpj}, {ORGANIZADOR.endereco}.
        Contato: <a href={`mailto:${ORGANIZADOR.email}`}>{ORGANIZADOR.email}</a>.
      </p>

      <h2>2. Inscrição</h2>
      <ul>
        <li>A inscrição é gratuita, pessoal e limitada às vagas disponíveis.</li>
        <li>O QR code de entrada é pessoal e pode ser conferido com documento na chegada.</li>
        <li>As atividades seguem a programação divulgada no site e podem mudar por motivo de segurança ou clima.</li>
      </ul>

      <h2>3. Cancelamento e mudanças</h2>
      <p>
        Se não puder ir, avise pelo e-mail acima para liberar a vaga. Se o evento for adiado ou cancelado, avisamos por
        e-mail.
      </p>

      <h2>4. Imagem</h2>
      <p>
        O evento é fotografado e filmado para divulgação e prestação de contas. Ao participar, você está ciente de que pode
        aparecer nessas imagens.
      </p>

      <h2>5. Dados pessoais</h2>
      <p>
        O uso dos seus dados está na <Link href="/privacidade">política de privacidade</Link>.
      </p>

      <h2>6. Foro</h2>
      <p>Fica eleito o foro de Brasília/DF, sem prejuízo do direito do consumidor de propor ação no próprio domicílio.</p>

      <p className="mt-12 text-xs opacity-60">Atualizados em {ATUALIZADO_EM}.</p>
    </LegalPage>
  );
}
