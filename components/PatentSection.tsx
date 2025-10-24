
import React from 'react';
import { Section, SubSection } from './Section';
import { ChipIcon } from './icons/ChipIcon';
import { LockIcon } from './icons/LockIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';

const PatentClaim: React.FC<{ number: number; children: React.ReactNode }> = ({ number, children }) => (
    <div className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-md">
        <span className="font-bold text-cyan-400">{number}.</span>
        <p className="text-gray-400 text-sm">{children}</p>
    </div>
);

export const PatentSection: React.FC = () => {
    return (
        <Section id="patent" title="Patent & Technical Framework">
            <SubSection title="U.S. Patent Application: Combined Genetic–Phenotypic Risk Scoring with PQC Security">
                <div className="space-y-4">
                    <p><strong>Abstract:</strong> A computer-implemented platform that fuses polygenic risk scores (PRS) and standardized phenotypic measures to generate a calibrated Genetic–Phenotypic Risk Score (GPRS). All data is protected by a suite of post-quantum cryptographic (PQC) algorithms.</p>
                    <p><strong>Field:</strong> Medical risk prediction and data security, integrating genome-wide data and neurocognitive phenotypes into a unified risk score while securing data flows against quantum-computing threats.</p>
                </div>
            </SubSection>
            
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <SubSection title="System Architecture & Core Functionality">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <ChipIcon className="w-8 h-8 text-indigo-400 mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-lg text-indigo-400">Genetic–Phenotypic Risk Scoring (GPRS) Platform</h4>
                                    <ul className="list-disc list-inside mt-2 space-y-1 text-gray-400">
                                        <li>Ingests genotype matrix G(n×m) and phenotypic vector F(n×p).</li>
                                        <li>Computes Polygenic Risk Score (PRS) and Phenotypic Score (PHS).</li>
                                        <li>Combines them into a GPRS via weighted, cross-validated formula.</li>
                                        <li>Calibrates GPRS into risk tiers (Low, Moderate, High, Critical).</li>
                                        <li>Continuously monitors for calibration drift using Kolmogorov–Smirnov tests.</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <LockIcon className="w-8 h-8 text-cyan-400 mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-lg text-cyan-400">Integrated Post-Quantum Cryptographic Suite</h4>
                                    <ul className="list-disc list-inside mt-2 space-y-1 text-gray-400">
                                        <li><strong>Dual-Envelope AEAD (QRDE-AEAD):</strong> Kyber-768 KEM + AES-GCM, nested within an HMAC-SHA3-256 envelope for robust security.</li>
                                        <li><strong>Q-Stream AEAD:</strong> SABER KEM + XChaCha20-Poly1305 for high-throughput streaming data.</li>
                                        <li><strong>HSS-LMS Signatures:</strong> Hierarchical Hash-Based Signatures for immutable audit logs.</li>
                                        <li><strong>Genomic Privacy KEM (GP-KEM):</strong> NTRU-Prime KEM tailored for sharded genomic data.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </SubSection>
                </div>
                <div className="lg:col-span-1">
                    <SubSection title="Key Patent Claims">
                         <div className="space-y-3">
                            <PatentClaim number={1}>
                                A computer-implemented system for generating a GPRS and protecting data, comprising a Data Input Module, a Risk Scoring Engine (with Polygenic, Phenotypic, and Combination units), a Calibration Module, and a PQC Module using a dual-envelope AEAD and hash-based signatures.
                            </PatentClaim>
                             <PatentClaim number={2}>
                                The system of claim 1, wherein the lattice-based key encapsulation mechanism comprises the Kyber-768 algorithm.
                            </PatentClaim>
                             <PatentClaim number={6}>
                                The system of claim 1, wherein the weighting parameter α is selected by k-fold cross-validation to maximize area under a receiver-operating characteristic curve.
                            </PatentClaim>
                              <PatentClaim number={8}>
                                A computer-implemented method for risk scoring and secure data handling, comprising receiving data, computing PRS/PHS, combining into GPRS, assigning a risk tier, and encrypting all data using the dual-envelope AEAD PQC construction.
                            </PatentClaim>
                         </div>
                    </SubSection>
                </div>
            </div>

            <SubSection title="Full Technical Report Overview">
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-gray-800 p-4 rounded-lg">
                        <h4 className="font-semibold text-indigo-400">GPRS Platform</h4>
                        <p className="text-sm text-gray-400 mt-2">Quantifies disability risk by integrating genomic, phenotypic, and environmental data into a single, recalibrating metric.</p>
                    </div>
                    <div className="bg-gray-800 p-4 rounded-lg">
                        <h4 className="font-semibold text-indigo-400">PQC Algorithms</h4>
                        <p className="text-sm text-gray-400 mt-2">Specialized algorithms (QRDE-AEAD, Q-Stream, etc.) designed for the specific threat model of long-term genomic data security.</p>
                    </div>
                     <div className="bg-gray-800 p-4 rounded-lg">
                        <h4 className="font-semibold text-indigo-400">Compliance & Interoperability</h4>
                        <p className="text-sm text-gray-400 mt-2">Aligns with FIPS 203/204/205, OMB M-23-02, and NIST SP 800-208, with clear performance benchmarks exceeding federal minimums.</p>
                    </div>
                 </div>
            </SubSection>
        </Section>
    );
};
