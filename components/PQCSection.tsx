import React, { useState } from 'react';
import { Section, SubSection } from './Section';
import { GanttChart } from './GanttChart';
import type { PqcStandard, LegalPrecedent, GanttTask } from '../types';
import { SecurityIcon } from './icons/SecurityIcon';
import { DocumentIcon } from './icons/DocumentIcon';
import { BalanceIcon } from './icons/BalanceIcon';
import { SearchIcon } from './icons/SearchIcon';
import { TargetIcon } from './icons/TargetIcon';
import { CloseIcon } from './icons/CloseIcon';

interface InfoModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const InfoModal: React.FC<InfoModalProps> = ({ title, onClose, children }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex justify-between items-center p-4 border-b border-gray-700">
          <h3 className="text-lg font-bold text-cyan-400">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Close modal">
            <CloseIcon className="w-6 h-6" />
          </button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-6 text-gray-300 prose prose-invert max-w-none">
          {children}
        </div>

        <footer className="p-4 border-t border-gray-700 text-right">
            <button
                onClick={onClose}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
            >
                Close
            </button>
        </footer>
      </div>
    </div>
  );
};

const pqcStandards: PqcStandard[] = [
  {
    title: 'NIST PQC Project (FIPS 203, 204, 205)',
    description: 'Finalized foundational algorithms (Kyber, Dilithium, SPHINCS+) for a quantum-resistant public-key infrastructure, replacing legacy standards like ECDH and RSA.',
    relevance: 'OMB Memo M-23-02 mandates adoption. Failure to migrate public services constitutes knowing maintenance of a failing system, denying "meaningful access".',
    learnMore: (
        <>
            <p>The National Institute of Standards and Technology (NIST) is leading the global effort to standardize quantum-resistant cryptographic algorithms. This multi-year project concluded with the selection of several primary algorithms intended for federal standardization:</p>
            <ul className="list-disc pl-5 mt-4 space-y-2">
                <li><strong>FIPS 203 (ML-KEM / CRYSTALS-Kyber):</strong> A Key Encapsulation Mechanism (KEM) used to establish a shared secret between two parties. This is the bedrock of secure communication, replacing methods like RSA and Elliptic-Curve Diffie-Hellman (ECDH) which are vulnerable to Shor's algorithm.</li>
                <li><strong>FIPS 204 (ML-DSA / CRYSTALS-Dilithium):</strong> A digital signature algorithm used to verify the authenticity and integrity of messages and software. It replaces legacy signature schemes like RSA and ECDSA.</li>
                <li><strong>FIPS 205 (SLH-DSA / SPHINCS+):</strong> A stateless hash-based signature algorithm. It provides an important alternative to the lattice-based Dilithium, offering diversity in the underlying mathematical hardness problems for greater security assurance.</li>
            </ul>
        </>
    )
  },
  {
    title: 'NSA/CISA Guidance (CNSSP 15)',
    description: 'Mandates a complete inventory of cryptographic systems, prioritizing high-impact, public-facing services for migration.',
    relevance: 'Disability accommodation systems handling PII/PHI are high-priority, making their PQC migration a direct compliance requirement.',
    learnMore: (
        <>
            <p>The Committee on National Security Systems Policy (CNSSP) 15, issued by the NSA, is a critical directive for National Security Systems. While it applies directly to defense and intelligence, its principles are broadly influential across the federal government. The guidance requires agencies to:</p>
            <ol className="list-decimal pl-5 mt-4 space-y-2">
                <li>Conduct a complete inventory of all systems that use public-key cryptography.</li>
                <li>Prioritize migration efforts based on the value and sensitivity of the data being protected.</li>
            </ol>
            <p className="mt-4">Systems handling disability accommodations are prime targets due to the sensitive Personally Identifiable Information (PII) and Protected Health Information (PHI) they contain. This data is a high-value asset for "harvest now, decrypt later" attacks, where adversaries collect encrypted data today with the intent of decrypting it once a powerful quantum computer is available.</p>
        </>
    )
  },
  {
    title: 'GAO Reports (GAO-23-106058)',
    description: 'Documents systemic, government-wide delays in PQC adoption, highlighting failures to meet established deadlines.',
    relevance: 'Provides evidence of systemic negligence, which can be framed as systemic discrimination due to the foreseeable denial of essential digital services.',
    learnMore: (
        <>
            <p>The Government Accountability Office (GAO) acts as the investigative arm of Congress. Its reports provide non-partisan, fact-based analysis of government programs. The reports cited (GAO-23-106058 & GAO-24-107115) are crucial evidence as they document a widespread and systemic failure of federal agencies to prepare for the quantum threat.</p>
            <p className="mt-4">Key findings often include:</p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
                <li>Lack of complete and accurate inventories of cryptographic systems.</li>
                <li>Failure to develop comprehensive migration strategies and timelines.</li>
                <li>Insufficient funding and expertise dedicated to the PQC transition.</li>
            </ul>
            <p className="mt-4">In a legal context, these reports serve as official, third-party documentation of a government-wide failure to meet its own established standard of care, strengthening the argument that the resulting vulnerabilities are a form of predictable negligence rather than an unforeseen accident.</p>
        </>
    )
  },
];

const legalPrecedents: LegalPrecedent[] = [
  {
    precedent: 'Nat’l Fed’n of the Blind v. Target Corp.',
    precedentDetail: 'Established that digital websites are "places of public accommodation."',
    authority: 'NIST IR 8413',
    authorityDetail: 'PQC migration roadmap explicitly requires maintaining or enhancing accessibility (WCAG 2.1 AA), forbidding a trade-off between security and access.'
  },
  {
    precedent: 'Olmstead v. L.C.',
    precedentDetail: 'Found that unjustified segregation of individuals with disabilities constitutes discrimination.',
    authority: 'NSA/CISA Joint Guide',
    authorityDetail: 'States "PQC readiness is integral to ensuring continuous service access for vulnerable populations," framing failure as a form of digital segregation.'
  },
  {
    precedent: 'Tennessee v. Lane',
    precedentDetail: 'Affirmed an affirmative obligation to ensure physical access to courts.',
    authority: 'OMB Memo M-23-02',
    authorityDetail: 'The memo\'s deadlines create a standard of care. Failure is akin to not maintaining the "digital courthouse steps," denying access.'
  }
];

const complianceTasks: GanttTask[] = [
    { name: 'Inventory Crypto-Dependent Systems', start: new Date('2025-10-01'), end: new Date('2026-01-31'), status: 'done' },
    { name: 'Conduct Quantum Risk Assessment', start: new Date('2026-02-01'), end: new Date('2026-04-30'), status: 'active' },
    { name: 'Implement Hybrid (Classical + PQC) Encryption', start: new Date('2026-05-01'), end: new Date('2026-12-31'), status: 'future' },
    { name: 'Full FIPS 203/204/205 Compliance', start: new Date('2027-01-01'), end: new Date('2027-09-30'), status: 'future' },
    { name: 'Achieve Full WCAG 2.2 AA Compliance', start: new Date('2027-01-01'), end: new Date('2027-12-31'), status: 'future' },
];

export const PQCSection: React.FC = () => {
    const [selectedStandard, setSelectedStandard] = useState<PqcStandard | null>(null);

    return (
        <Section id="pqc" title="PQC & Federal Accessibility Obligations">
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pqcStandards.map((standard, index) => (
                    <div key={index} className="flex flex-col bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 hover:border-cyan-500 transition-colors duration-300">
                        <div className="flex-grow">
                            <h4 className="text-xl font-bold text-cyan-400 mb-3">{standard.title}</h4>
                            <p className="text-gray-400 mb-4">{standard.description}</p>
                            <p className="text-sm bg-gray-700/50 p-3 rounded-md border-l-4 border-cyan-500">{standard.relevance}</p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-700/50 text-right">
                            <button
                                onClick={() => setSelectedStandard(standard)}
                                className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                                aria-label={`Learn more about ${standard.title}`}
                            >
                                Learn More &rarr;
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <SubSection title="Legal Argument: Synthesis of Technology & Civil Rights">
                 <p className="mb-6 text-lg">An agency's failure to implement mandated PQC standards is a <strong className="text-indigo-400">violation of the Rehabilitation Act's requirement for "meaningful access"</strong> by exposing disability services to predictable, catastrophic failure.</p>
                <div className="space-y-6">
                    {legalPrecedents.map((item, index) => (
                        <div key={index} className="grid md:grid-cols-2 gap-6 bg-gray-900/40 p-4 rounded-lg">
                            <div className="border-r border-gray-700 pr-6">
                                <h5 className="font-semibold text-indigo-400 flex items-center gap-2"><BalanceIcon className="w-5 h-5"/> Legal Precedent</h5>
                                <p className="font-bold mt-2">{item.precedent}</p>
                                <p className="text-gray-400 text-sm mt-1">{item.precedentDetail}</p>
                            </div>
                            <div>
                                <h5 className="font-semibold text-cyan-400 flex items-center gap-2"><DocumentIcon className="w-5 h-5"/> Technical Authority & Implication</h5>
                                <p className="font-bold mt-2">{item.authority}</p>
                                <p className="text-gray-400 text-sm mt-1">{item.authorityDetail}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </SubSection>

            <SubSection title="Critical Evidence for Discovery & Trial">
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-xl font-semibold mb-3 flex items-center gap-2"><SearchIcon className="w-6 h-6"/> Agency Non-Compliance</h4>
                        <ul className="list-disc list-inside space-y-2 text-gray-400">
                           <li><strong>FOIA Requests:</strong> Target PQC migration plans and vulnerability assessments for disability systems.</li>
                            <li><strong>Depositions (CIO/CISO):</strong> Question awareness of GAO reports and actions taken per CNSSP 15.</li>
                        </ul>
                    </div>
                     <div>
                        <h4 className="text-xl font-semibold mb-3 flex items-center gap-2"><SecurityIcon className="w-6 h-6"/> Tangible Quantum Threat</h4>
                        <ul className="list-disc list-inside space-y-2 text-gray-400">
                             <li><strong>Mechanism of Harm:</strong> Shor's algorithm enabling "harvest now, decrypt later" attacks on stored medical data.</li>
                            <li><strong>Service Disruption:</strong> Forging digital signatures on screen reader updates or intercepting remote sign-language feeds.</li>
                        </ul>
                    </div>
                     <div className="md:col-span-2">
                        <h4 className="text-xl font-semibold mb-3 flex items-center gap-2"><TargetIcon className="w-6 h-6"/> PQC-WCAG Integration Gaps</h4>
                        <ul className="list-disc list-inside space-y-2 text-gray-400">
                             <li><strong>Cryptographic Failure:</strong> Use of non-quantum-resistant TLS cipher suites.</li>
                            <li><strong>Accessibility Failure:</strong> Concurrent WCAG 2.1 AA violations, proving a pattern of technological neglect.</li>
                        </ul>
                    </div>
                </div>
            </SubSection>

            <SubSection title="Proposed Remedy: Court-Ordered Compliance Roadmap">
                <GanttChart tasks={complianceTasks} />
            </SubSection>

            {selectedStandard && (
              <InfoModal title={selectedStandard.title} onClose={() => setSelectedStandard(null)}>
                {selectedStandard.learnMore}
              </InfoModal>
            )}
        </Section>
    );
};