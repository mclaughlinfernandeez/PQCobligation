
import React from 'react';
import { Section, SubSection } from './Section';
import { GanttChart } from './GanttChart';
import type { PqcStandard, LegalPrecedent, GanttTask } from '../types';
import { SecurityIcon } from './icons/SecurityIcon';
import { DocumentIcon } from './icons/DocumentIcon';
import { BalanceIcon } from './icons/BalanceIcon';
import { SearchIcon } from './icons/SearchIcon';
import { TargetIcon } from './icons/TargetIcon';

const pqcStandards: PqcStandard[] = [
  {
    title: 'NIST PQC Project (FIPS 203, 204, 205)',
    description: 'Finalized foundational algorithms (Kyber, Dilithium, SPHINCS+) for a quantum-resistant public-key infrastructure, replacing legacy standards like ECDH and RSA.',
    relevance: 'OMB Memo M-23-02 mandates adoption. Failure to migrate public services constitutes knowing maintenance of a failing system, denying "meaningful access".'
  },
  {
    title: 'NSA/CISA Guidance (CNSSP 15)',
    description: 'Mandates a complete inventory of cryptographic systems, prioritizing high-impact, public-facing services for migration.',
    relevance: 'Disability accommodation systems handling PII/PHI are high-priority, making their PQC migration a direct compliance requirement.'
  },
  {
    title: 'GAO Reports (GAO-23-106058)',
    description: 'Documents systemic, government-wide delays in PQC adoption, highlighting failures to meet established deadlines.',
    relevance: 'Provides evidence of systemic negligence, which can be framed as systemic discrimination due to the foreseeable denial of essential digital services.'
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
    { name: 'Inventory Crypto-Dependent ADA Systems', start: new Date('2025-10-01'), end: new Date('2026-01-31'), status: 'done' },
    { name: 'Conduct Quantum Risk Assessment', start: new Date('2026-02-01'), end: new Date('2026-04-30'), status: 'active' },
    { name: 'Implement Hybrid (Classical + PQC) Encryption', start: new Date('2026-05-01'), end: new Date('2026-12-31'), status: 'future' },
    { name: 'Full FIPS 203/204/205 Compliance', start: new Date('2027-01-01'), end: new Date('2027-09-30'), status: 'future' },
    { name: 'Achieve Full WCAG 2.2 AA Compliance', start: new Date('2027-01-01'), end: new Date('2027-12-31'), status: 'future' },
];

export const PQCSection: React.FC = () => {
    return (
        <Section id="pqc" title="PQC: An ADA Title II Obligation">
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pqcStandards.map((standard, index) => (
                    <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 hover:border-cyan-500 transition-colors duration-300">
                        <h4 className="text-xl font-bold text-cyan-400 mb-3">{standard.title}</h4>
                        <p className="text-gray-400 mb-4">{standard.description}</p>
                        <p className="text-sm bg-gray-700/50 p-3 rounded-md border-l-4 border-cyan-500">{standard.relevance}</p>
                    </div>
                ))}
            </div>

            <SubSection title="Legal Argument: Synthesis of Technology & Civil Rights">
                 <p className="mb-6 text-lg">An agency's failure to implement mandated PQC standards is a <strong className="text-indigo-400">per se violation of ADA Title II's "meaningful access"</strong> requirement by exposing disability services to predictable, catastrophic failure.</p>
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

        </Section>
    );
};
