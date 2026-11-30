import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { ATUALIZADO_EM, ORGANIZADOR } from "@/lib/organizador";

export const metadata: Metadata = {
  title: "Política de privacidade | Protur Educacional",
  description: "Como o Protur Educacional trata os dados de quem se inscreve.",
};

export default function PrivacidadePage() {
  return (
    <LegalPage titulo="Política de privacidade">
      <h2>1. Quem cuida dos seus dados</h2>
      <p>
        O controlador dos dados coletados neste site é o {ORGANIZADOR.razaoSocial}, CNPJ {ORGANIZADOR.cnpj},{" "}
        {ORGANIZADOR.endereco}, realizador do Protur Educacional.
      </p>

      <h2>2. Quais dados coletamos</h2>
      <p>Na inscrição: nome completo, e-mail, telefone e endereço.</p>

      <h2>3. Para que usamos</h2>
      <ul>
        <li>Confirmar sua inscrição e emitir o QR code de entrada.</li>
        <li>Enviar o ingresso e avisos do evento por e-mail e telefone.</li>
        <li>Prestar contas do alcance do evento, sempre de forma agregada, sem identificar você.</li>
      </ul>

      <h2>4. Com quem compartilhamos</h2>
      <p>
        Não vendemos nem cedemos seus dados. Eles passam apenas pelos fornecedores que fazem o site e a inscrição
        funcionarem: Vercel (hospedagem), Supabase (banco de dados), Pulse (emissão do ingresso) e Resend (e-mail).
      </p>

      <h2>5. Por quanto tempo guardamos</h2>
      <p>
        Até 5 anos após o evento, para controle de participação e prestação de contas. Depois disso os dados são
        apagados ou anonimizados.
      </p>

      <h2>6. Seus direitos</h2>
      <p>
        Pela LGPD (Lei 13.709/2018) você pode pedir confirmação de tratamento, acesso, correção, anonimização,
        portabilidade, exclusão e revogação do consentimento. Escreva para{" "}
        <a href={`mailto:${ORGANIZADOR.email}`}>{ORGANIZADOR.email}</a>. Respondemos em até 15 dias.
      </p>

      <h2>7. Cookies</h2>
      <p>O site não usa cookies de publicidade nem ferramentas de rastreamento.</p>

      <h2>8. Segurança</h2>
      <p>
        Os dados ficam em banco com acesso restrito por regras de permissão. Em caso de incidente com risco a você,
        avisamos você e a Autoridade Nacional de Proteção de Dados.
      </p>

      <p className="mt-12 text-xs opacity-60">Atualizada em {ATUALIZADO_EM}.</p>
    </LegalPage>
  );
}
