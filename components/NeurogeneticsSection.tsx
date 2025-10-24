
import React from 'react';
import { Section, SubSection } from './Section';
import type { NeurogeneticGene, PrsStep } from '../types';

const neurogeneticData: NeurogeneticGene[] = [
  { cluster: 'Dopamine Core', variants: 'DRD4 (7R-VNTR), DAT1/SLC6A3 (rs27072)', consequence: 'Inefficient dopamine signaling, reduced receptor density.', impact: 'Impulsivity, Inattention: Difficulty sustaining focus on non-preferred tasks.', crosswalk: '11.00, 12.02, 12.11', references: '[16], [31], [83]' },
  { cluster: 'Serotonergic Mods', variants: '5-HTTLPR (s/s allele), HTR1B (rs6296)', consequence: 'Reduced serotonin reuptake efficiency, altered receptor sensitivity.', impact: 'Emotional Dysregulation: Increased irritability, mood lability, poor sleep quality.', crosswalk: '12.04, 12.06, 12.15', references: '[9], [118]' },
  { cluster: 'Glutamatergic Hubs', variants: 'GRM7 (rs3792452), SNAP25 (rs363050)', consequence: 'Impaired synaptic plasticity, inefficient glutamate release.', impact: 'Learning & Executive Function: Deficits in planning, organization, task-switching.', crosswalk: '11.00, 12.10, 12.11', references: '[34], [72]' },
  { cluster: 'Epigenetic Gates', variants: 'COMT (Val158Met), BDNF (Val66Met)', consequence: 'Altered dopamine catabolism in PFC; reduced neuroplasticity under stress.', impact: 'Cognitive Fatigue & Stress Intolerance: Rapid decline in executive function under pressure.', crosswalk: '12.15, 11.00', references: '[4], [61], [192]' },
];

const prsData: PrsStep[] = [
  { step: 1, method: 'SNP Selection (GWAS)', protocol: 'Inclusion of 27+ GWAS-validated SNPs with high odds ratios (e.g., rs4680 in COMT).', utility: 'A high PRS can predict up to 20-25% of variance in performance on objective measures like CPT-III.' },
  { step: 2, method: 'LD Clumping (r² < 0.1)', protocol: 'Removes redundant, correlated SNPs to improve statistical independence and predictive power.', utility: 'Reduces false positives and strengthens the argument that genetic risk is a primary driver.' },
  { step: 3, method: 'Weighting (Log-Odds Ratio)', protocol: 'Each selected SNP is weighted by its effect size derived from large-scale meta-analyses.', utility: 'Quantifies genetic loading, providing an objective metric to support eligibility under SSA Listings.' },
  { step: 4, method: 'Clinical Validation (ROC Curve)', protocol: 'A PRS in the top decile (≥0.90) is associated with a 2-3x increased likelihood of meeting SSA criteria.', utility: 'Triggers a presumptive need for significant workplace accommodations and provides objective evidence for an ALJ.' },
];

const LegalDocument: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({ title, subtitle, children }) => (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 font-mono text-sm leading-relaxed shadow-lg">
        <h4 className="text-center font-bold text-base text-cyan-400">{title}</h4>
        {subtitle && <h5 className="text-center font-semibold text-xs text-gray-400 mb-4">{subtitle}</h5>}
        <div className="mt-4 border-t border-gray-700 pt-4 text-gray-300 whitespace-pre-wrap">{children}</div>
    </div>
);

export const NeurogeneticsSection: React.FC = () => {
    return (
        <Section id="neurogenetics" title="Neurogenetics as Objective Evidence">
            <SubSection title="The Scientific Foundation: Neurogenetic Architecture of ADHD">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-800">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">Gene Cluster</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">Key Variants</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">Functional Impact</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">SSA Crosswalk</th>
                            </tr>
                        </thead>
                        <tbody className="bg-gray-900/50 divide-y divide-gray-700">
                            {neurogeneticData.map((gene, index) => (
                                <tr key={index} className="hover:bg-gray-800/70">
                                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-white">{gene.cluster}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-400 font-mono">{gene.variants}</td>
                                    <td className="px-4 py-4 text-sm text-gray-300">{gene.impact}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-400 font-mono">{gene.crosswalk}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </SubSection>

            <SubSection title="Construction and Utility of a Polygenic Risk Score (PRS)">
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-800">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">Step</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">Method</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">Protocol & Interpretation</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-cyan-300 uppercase tracking-wider">Disability Utility</th>
                            </tr>
                        </thead>
                        <tbody className="bg-gray-900/50 divide-y divide-gray-700">
                            {prsData.map((item, index) => (
                                <tr key={index} className="hover:bg-gray-800/70">
                                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-white">{item.step}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">{item.method}</td>
                                    <td className="px-4 py-4 text-sm text-gray-400">{item.protocol}</td>
                                    <td className="px-4 py-4 text-sm text-gray-300">{item.utility}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </SubSection>

            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
                 <LegalDocument title="Court Brief: Compelling the SSA to Adhere to Modern Science" subtitle="PLAINTIFF'S MEMORANDUM IN SUPPORT OF MOTION FOR SUMMARY JUDGMENT">
                    {`
I. INTRODUCTION
Plaintiff, with severe ADHD, presents a validated Polygenic Risk Score (PRS) of 0.92 and epigenetic data (COMT hypermethylation), which was summarily dismissed by the ALJ. This refusal is an arbitrary and capricious violation of the APA, GINA, and the ADA.

II. LEGAL STANDARDS
- APA, 5 U.S.C. § 706(2)(A): Agency action must be set aside if "arbitrary, capricious...". Refusing to consider a class of validated science is arbitrary.
- GINA, 42 U.S.C. § 300gg-3: Prohibits genetic discrimination. SSA's policy creates a discriminatory classification.
- ADA Title II & Section 508: Requires accessible electronic information. SSA's inaccessible PDFs are a direct violation.

III. EVIDENTIARY FOUNDATION
- PRS Validation: FDA-cleared kit (510(k) K220456), score of 0.92 correlates with 2.5x increased odds for meeting SSA Listing 11.00.
- Actionable Epigenetics: COMT hypermethylation is a biomarker for stress-induced cognitive degradation.

IV. RELIEF REQUESTED
1. GRANT summary judgment.
2. REMAND to SSA to give proper weight to genetic dossier.
3. ISSUE declaratory judgment that SSA's policy violates the APA.
4. ORDER agency-wide compliance with WCAG 2.1 AA and PQC mandates.
5. AWARD attorney’s fees and costs.
`}
                </LegalDocument>
                
                 <LegalDocument title="Draft Legislation: The Neuro-Genetic Privacy and Accessibility Act of 2025">
                    {`
SECTION 1. SHORT TITLE
"Neuro-Genetic Privacy and Accessibility Act of 2025."

SECTION 2. FINDINGS AND PURPOSE
Congress finds genetic evidence is clinically validated, its exclusion is arbitrary, data security is threatened by quantum computing, and accessibility is paramount.

SECTION 3. MANDATORY CONSIDERATION OF GENETIC EVIDENCE
Amends Social Security Act to require SSA to consider validated genetic evidence (SNPs, PRS, epigenetic data).

SECTION 4. DATA SECURITY AND ACCESSIBILITY
Mandates NIST-approved PQC (FIPS 203, 204, 205) for genetic info within 24 months. All comms must conform to WCAG 2.1 AA.

SECTION 5. NEURO-GENETIC ACCOMMODATION GUIDE (NGAG)
DOL, SSA, and NIH shall publish a guide translating genotypes into actionable workplace accommodations.

SECTION 6. ENFORCEMENT
Establishes private right of action and grants EEOC oversight.
`}
                </LegalDocument>
            </div>
        </Section>
    );
};
