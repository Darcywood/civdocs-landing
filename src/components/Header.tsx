'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import OptimizedImage from '@/components/OptimizedImage';

const appOrigin = process.env.NEXT_PUBLIC_WEB_APP_URL ?? 'https://app.civdocs.com.au';
const appLoginUrl = `${appOrigin.replace(/\/$/, '')}/login`;

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [isFeaturesDropdownOpen, setIsFeaturesDropdownOpen] = useState(false);
  const [isFreeToolsDropdownOpen, setIsFreeToolsDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setIsResourcesDropdownOpen] = useState(false);
  const [isSupportDropdownOpen, setIsSupportDropdownOpen] = useState(false);

  const toggleMobileMenu = () => {
    if (isMobileMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsProductDropdownOpen(false);
    setIsFeaturesDropdownOpen(false);
    setIsFreeToolsDropdownOpen(false);
    setIsResourcesDropdownOpen(false);
    setIsSupportDropdownOpen(false);
    document.body.classList.remove('overflow-hidden');
  };

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
    document.body.classList.add('overflow-hidden');
  };

  const toggleProductDropdown = () => {
    setIsProductDropdownOpen(!isProductDropdownOpen);
  };

  const toggleFeaturesDropdown = () => {
    setIsFeaturesDropdownOpen(!isFeaturesDropdownOpen);
  };

  const toggleFreeToolsDropdown = () => {
    setIsFreeToolsDropdownOpen(!isFreeToolsDropdownOpen);
  };

  const toggleResourcesDropdown = () => {
    setIsResourcesDropdownOpen(!isResourcesDropdownOpen);
  };

  const toggleSupportDropdown = () => {
    setIsSupportDropdownOpen(!isSupportDropdownOpen);
  };

  return (
    <>
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-[80]">
        <div className={`transition-all duration-200 ${
          isMobileMenuOpen ? 'shadow-none' : 'shadow-sm'
        }`} style={{ backgroundColor: 'rgb(255, 255, 255)' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <div className="flex-shrink-0">
                <Link href="/">
                  <OptimizedImage src="/homepage/pngcivdocs1000x400.png" alt="CivDocs" width={200} height={64} className="h-16 w-auto" />
                </Link>
              </div>
              
              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-8">
                <nav className="flex items-center space-x-8">
                  <div className="relative group">
                    <button className="text-[#1E1E1E] hover:text-[#FF8C32] transition-all duration-300 font-medium text-base relative">
                      Product
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF8C32] transition-all duration-300 group-hover:w-full"></span>
                    </button>
                    {/* Product Dropdown */}
                    <div className="absolute top-full left-0 mt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4 space-y-2">
                        <a href="/plant-hire" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Plant Hire</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Logbook, machine hours, attachments and billing for plant hire</p>
                        </a>
                        <a href="/civil-contractors" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Civil Contractors</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Cost tracking, pre-starts, and timesheets for civil projects</p>
                        </a>
                        <a href="/industries/quarries" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Quarries</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Quarry dockets and monthly invoicing for quarry operators</p>
                        </a>
                        <a href="/industries/earthmoving" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Earthmoving</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Truck loads, machine hours and the site diary for earthmoving crews</p>
                        </a>
                        <a href="/industries/concreting" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Concreting</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Scheduling, site records, materials and payroll for concreting crews</p>
                        </a>
                        <a href="/industries/trucks-and-haulage" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Trucks & Haulage</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Load tracking by number plate, truck earnings and float shift charges</p>
                        </a>
                        <a href="/crank-ai" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Crank.ai</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">AI-powered assistant to streamline your workflow</p>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <button
                      type="button"
                      className="text-[#1E1E1E] hover:text-[#FF8C32] transition-all duration-300 font-medium text-base relative"
                      aria-haspopup="true"
                      aria-label="Features menu"
                    >
                      Features
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF8C32] transition-all duration-300 group-hover:w-full"></span>
                    </button>
                    {/* Features Dropdown */}
                    <div className="absolute top-full left-0 mt-2 w-[40rem] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4 grid grid-cols-2 gap-2 max-h-[80vh] overflow-y-auto">
                        <a href="/features/logbook" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Logbook</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Digital plant hire logbook for wet hire and hourly hire jobs</p>
                        </a>
                        <a href="/features/logbook/day-dockets" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Day dockets</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Branded PDF day dockets emailed to each job&apos;s recipients</p>
                        </a>
                        <a href="/features/logbook/custom-day-dockets" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Custom day dockets</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Day dockets branded with your logo and company colours</p>
                        </a>
                        <a href="/features/invoicing" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Invoicing</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Invoices built from signed day dockets</p>
                        </a>
                        <a href="/features/prestarts" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Prestarts</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Digital prestart app for plant and machinery</p>
                        </a>
                        <a href="/features/plant-and-equipment" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Plant and equipment</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Machines, attachments, combos, float fees and servicing</p>
                        </a>
                        <a href="/features/payroll" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Payroll</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Site hours pushed into Xero, MYOB or QuickBooks payroll</p>
                        </a>
                        <a href="/features/dashboard" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Dashboard</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Ready to claim, ready to invoice, jobs and machines on one screen</p>
                        </a>
                        <a href="/features/forms-and-safety" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Forms and safety</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">SWMS, safety and custom forms</p>
                        </a>
                        <a href="/features/scheduling" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Scheduling</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Drag-and-drop scheduling for crews and plant</p>
                        </a>
                        <a href="/features/jobs" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Jobs</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Revenue, hours and what&apos;s ready to invoice on every plant hire job</p>
                        </a>
                        <a href="/features/clients" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Clients</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Clients above their jobs, with rates for each client</p>
                        </a>
                        <a href="/features/site-diary" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Site diary</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Digital site diary for everything that happens on site</p>
                        </a>
                        <a href="/features/truck-tracking" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Truck tracking</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Truck load tracking by number plate</p>
                        </a>
                        <a href="/features/site-docs" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Site docs</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Plans, permits and survey files for each job</p>
                        </a>
                        <a href="/features/timesheets-and-leave" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Timesheets and leave</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Crew timesheets, sign-off and leave requests</p>
                        </a>
                        <a href="/features/employees-and-onboarding" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Employees and onboarding</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Employees, tickets and licences, and new starter onboarding</p>
                        </a>
                        <a href="/features/quarry" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Quarry</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Quarry dockets and monthly invoicing</p>
                        </a>
                        <a href="/features/site-equipment" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Site equipment</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Track tools and site gear, check in and out, test and tag</p>
                        </a>
                        <a href="/features/purchase-orders" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Purchase orders</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Purchase orders for projects, machines and the business</p>
                        </a>
                        <a href="/features/suppliers" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Suppliers</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Supplier ABNs, materials and supplies for jobs and POs</p>
                        </a>
                        <a href="/features/pipeline-leads" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Pipeline &amp; Leads</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Incoming enquiries, tender due dates and follow-ups</p>
                        </a>
                        <a href="/integrations" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Integrations</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">CivDocs with Xero, MYOB and QuickBooks</p>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <button className="text-[#1E1E1E] hover:text-[#FF8C32] transition-all duration-300 font-medium text-base relative">
                      Free Tools
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF8C32] transition-all duration-300 group-hover:w-full"></span>
                    </button>
                    {/* Free Tools Dropdown */}
                    <div className="absolute top-full left-0 mt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4 space-y-2">
                        <a href="/free-tools" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">All free tools</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Risk assessments, capability statements and CSV to KML</p>
                        </a>
                        <a href="/signup" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Start a free trial</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">14 days, no credit card required</p>
                        </a>
                        <Link href="/capability-statement" prefetch={false} className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Capability Statement Generator</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Create a professional capability statement in minutes</p>
                        </Link>
                        <Link href="/free-tools/risk-assessment" prefetch={false} className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Free Machine Risk Assessment Generator</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Generate a compliant risk management report for your plant</p>
                        </Link>
                        <Link href="/free-tools/templates" prefetch={false} className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Free Templates</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Day docket, prestart, site diary and timesheet templates</p>
                        </Link>
                        <Link href="/free-tools/calculators" prefetch={false} className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Free Calculators</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Plant hire rate, machine utilisation and truck loads</p>
                        </Link>
                        <Link href="/free-tools/csv-to-kml" prefetch={false} className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">CSV to KML Converter</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Convert survey control points to Google Earth KML instantly</p>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <button className="text-[#1E1E1E] hover:text-[#FF8C32] transition-all duration-300 font-medium text-base relative">
                      Resources
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF8C32] transition-all duration-300 group-hover:w-full"></span>
                    </button>
                    {/* Resources Dropdown */}
                    <div className="absolute top-full left-0 mt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4 space-y-2">
                        <a href="/case-studies" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Case studies</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">How real CivDocs customers run dockets, prestarts, invoicing and payroll</p>
                        </a>
                        <a href="/guides" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Guides</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Step-by-step guides to help you get started</p>
                        </a>
                        <a href="/compare" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Compare</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">CivDocs compared with other civil and plant hire software</p>
                        </a>
                        <a href="/blog" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Blog</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Guides on timesheets, prestarts, logbooks and job costs</p>
                        </a>
                        <a href="/pricing" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Pricing</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Custom pricing based on team and fleet size</p>
                        </a>
                        <a href="/video-tutorials" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Video Tutorials</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Watch video tutorials to master CivDocs</p>
                        </a>
                        <a href="/affiliate-partners" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Affiliate Partners</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Earn 30% of recurring revenue by partnering with CivDocs</p>
                        </a>
                        <a href="/crank-ai-cheat-sheet" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Crank.ai Cheat Sheet</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Quick reference guide for Crank.ai commands and queries</p>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <button className="text-[#1E1E1E] hover:text-[#FF8C32] transition-all duration-300 font-medium text-base relative">
                      Support
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF8C32] transition-all duration-300 group-hover:w-full"></span>
                    </button>
                    {/* Support Dropdown */}
                    <div className="absolute top-full left-0 mt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4 space-y-2">
                        <a href="/support" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">FAQs and Support</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">Reach out if you have any questions or require help</p>
                        </a>
                        <a href="/support?inquiry=enterprise" className="block rounded-xl bg-white border border-gray-200 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                          <h3 className="text-base font-semibold text-[#111827]">Enterprise enquiries</h3>
                          <p className="mt-1 text-sm font-normal text-[#6B7280]">For large companies with multiple divisions</p>
                        </a>
                      </div>
                    </div>
                  </div>
                </nav>

                <div className="flex items-center gap-5 shrink-0">
                  <a
                    href={appLoginUrl}
                    className="text-[#1E1E1E] hover:text-[#FF8C32] transition-all duration-300 font-medium text-base whitespace-nowrap"
                  >
                    Log in
                  </a>
                  <Link
                    href="/signup"
                    className="inline-flex items-center px-5 py-2.5 border-2 border-[#FF8C32] text-[#1E1E1E] font-semibold text-base rounded-full hover:bg-[#FFF5ED] transition-all duration-200 ease-out whitespace-nowrap"
                  >
                    Start free trial
                  </Link>
                  <a
                    href="/book"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold text-base rounded-full hover:shadow-xl hover:scale-[1.02] transition-all duration-200 ease-out whitespace-nowrap"
                  >
                    Book a call →
                  </a>
                </div>
              </div>
              
              {/* Mobile menu button */}
              <div className="lg:hidden">
                <button 
                  onClick={toggleMobileMenu}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200 shadow-sm"
                  aria-label="Toggle mobile menu"
                >
                  <div className="w-5 h-5 relative flex items-center justify-center">
                    <span className={`absolute w-5 h-[2px] bg-gray-900 rounded-full transition-all duration-300 ease-in-out ${
                      isMobileMenuOpen ? 'rotate-45' : '-translate-y-1.5'
                    }`}></span>
                    <span className={`absolute w-5 h-[2px] bg-gray-900 rounded-full transition-all duration-300 ease-in-out ${
                      isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                    }`}></span>
                    <span className={`absolute w-5 h-[2px] bg-gray-900 rounded-full transition-all duration-300 ease-in-out ${
                      isMobileMenuOpen ? '-rotate-45' : 'translate-y-1.5'
                    }`}></span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Humlytics Style with Framer Motion */}
      <AnimatePresence mode="wait">
        {isMobileMenuOpen && (
          <>
            {/* Backdrop - below header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 0.15,
                ease: [0.4, 0, 0.2, 1]
              }}
              className="fixed inset-0 top-[80px] bg-black/20 z-[70] lg:hidden"
              onClick={closeMobileMenu}
            />
        
            {/* Menu Card - drops down from header */}
            <motion.div
              key="mobile-menu"
              initial={{ 
                opacity: 0,
                scale: 0.96,
                y: -8
              }}
              animate={{ 
                opacity: 1,
                scale: 1,
                y: 0
              }}
              exit={{ 
                opacity: 0,
                scale: 0.96,
                y: -8
              }}
              transition={{ 
                duration: 0.18,
                ease: [0.4, 0, 0.2, 1]
              }}
              className="fixed top-[80px] left-0 right-0 z-[75] rounded-b-2xl shadow-lg overflow-hidden lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto"
              style={{ backgroundColor: 'rgb(255, 255, 255)' }}
            >
              {/* Menu content */}
              <div className="px-8 py-8 space-y-2">
                {/* Product Dropdown */}
                <div>
                  <button 
                    onClick={toggleProductDropdown}
                    className="w-full flex items-center justify-between py-5 text-left"
                  >
                    <span className="text-[16px] font-medium text-gray-600">Product</span>
                    <svg 
                      className={`w-6 h-6 text-gray-400 transform transition-transform duration-200 ${
                        isProductDropdownOpen ? 'rotate-180' : ''
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Product Dropdown */}
                  <AnimatePresence>
                    {isProductDropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pb-4 pt-2 space-y-3 overflow-hidden"
                      >
                        <a
                          href="/plant-hire"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Plant Hire</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Logbook, machine hours, attachments and billing for plant hire</p>
                        </a>
                        <a
                          href="/civil-contractors"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Civil Contractors</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Cost tracking, pre-starts, and timesheets for civil projects</p>
                        </a>
                        <a
                          href="/industries/quarries"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Quarries</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Quarry dockets and monthly invoicing for quarry operators</p>
                        </a>
                        <a
                          href="/industries/earthmoving"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Earthmoving</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Truck loads, machine hours and the site diary for earthmoving crews</p>
                        </a>
                        <a
                          href="/industries/concreting"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Concreting</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Scheduling, site records, materials and payroll for concreting crews</p>
                        </a>
                        <a
                          href="/industries/trucks-and-haulage"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Trucks & Haulage</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Load tracking by number plate, truck earnings and float shift charges</p>
                        </a>
                        <a
                          href="/crank-ai" 
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Crank.ai</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">AI-powered assistant to streamline your workflow</p>
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Features Dropdown */}
                <div>
                  <button 
                    type="button"
                    onClick={toggleFeaturesDropdown}
                    className="w-full flex items-center justify-between py-5 text-left"
                    aria-expanded={isFeaturesDropdownOpen}
                    aria-controls="mobile-features-menu"
                    aria-label="Features menu"
                  >
                    <span className="text-[16px] font-medium text-gray-600">Features</span>
                    <svg 
                      className={`w-6 h-6 text-gray-400 transform transition-transform duration-200 ${
                        isFeaturesDropdownOpen ? 'rotate-180' : ''
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <AnimatePresence>
                    {isFeaturesDropdownOpen && (
                      <motion.div 
                        id="mobile-features-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pb-4 pt-2 space-y-3 overflow-hidden"
                      >
                        <a
                          href="/features/logbook"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Logbook</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Digital plant hire logbook for wet hire and hourly hire jobs</p>
                        </a>
                        <a
                          href="/features/logbook/day-dockets"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Day dockets</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Branded PDF day dockets emailed to each job&apos;s recipients</p>
                        </a>
                        <a
                          href="/features/logbook/custom-day-dockets"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Custom day dockets</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Day dockets branded with your logo and company colours</p>
                        </a>
                        <a
                          href="/features/invoicing"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Invoicing</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Invoices built from signed day dockets</p>
                        </a>
                        <a
                          href="/features/prestarts"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Prestarts</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Digital prestart app for plant and machinery</p>
                        </a>
                        <a
                          href="/features/plant-and-equipment"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Plant and equipment</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Machines, attachments, combos, float fees and servicing</p>
                        </a>
                        <a
                          href="/features/payroll"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Payroll</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Site hours pushed into Xero, MYOB or QuickBooks payroll</p>
                        </a>
                        <a
                          href="/features/dashboard"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Dashboard</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Ready to claim, ready to invoice, jobs and machines on one screen</p>
                        </a>
                        <a
                          href="/features/forms-and-safety"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Forms and safety</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">SWMS, safety and custom forms</p>
                        </a>
                        <a
                          href="/features/scheduling"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Scheduling</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Drag-and-drop scheduling for crews and plant</p>
                        </a>
                        <a
                          href="/features/jobs"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Jobs</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Revenue, hours and what&apos;s ready to invoice on every plant hire job</p>
                        </a>
                        <a
                          href="/features/clients"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Clients</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Clients above their jobs, with rates for each client</p>
                        </a>
                        <a
                          href="/features/site-diary"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Site diary</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Digital site diary for everything that happens on site</p>
                        </a>
                        <a
                          href="/features/truck-tracking"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Truck tracking</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Truck load tracking by number plate</p>
                        </a>
                        <a
                          href="/features/site-docs"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Site docs</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Plans, permits and survey files for each job</p>
                        </a>
                        <a
                          href="/features/timesheets-and-leave"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Timesheets and leave</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Crew timesheets, sign-off and leave requests</p>
                        </a>
                        <a
                          href="/features/employees-and-onboarding"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Employees and onboarding</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Employees, tickets and licences, and new starter onboarding</p>
                        </a>
                        <a
                          href="/features/quarry"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Quarry</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Quarry dockets and monthly invoicing</p>
                        </a>
                        <a
                          href="/features/site-equipment"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Site equipment</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Track tools and site gear, check in and out, test and tag</p>
                        </a>
                        <a
                          href="/features/purchase-orders"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Purchase orders</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Purchase orders for projects, machines and the business</p>
                        </a>
                        <a
                          href="/features/suppliers"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Suppliers</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Supplier ABNs, materials and supplies for jobs and POs</p>
                        </a>
                        <a
                          href="/features/pipeline-leads"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Pipeline &amp; Leads</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Incoming enquiries, tender due dates and follow-ups</p>
                        </a>
                        <a
                          href="/integrations"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Integrations</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">CivDocs with Xero, MYOB and QuickBooks</p>
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Free Tools Dropdown */}
                <div>
                  <button 
                    onClick={toggleFreeToolsDropdown}
                    className="w-full flex items-center justify-between py-5 text-left"
                  >
                    <span className="text-[16px] font-medium text-gray-600">Free Tools</span>
                    <svg 
                      className={`w-6 h-6 text-gray-400 transform transition-transform duration-200 ${
                        isFreeToolsDropdownOpen ? 'rotate-180' : ''
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <AnimatePresence>
                    {isFreeToolsDropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pb-4 pt-2 space-y-3 overflow-hidden"
                      >
                        <a
                          href="/free-tools"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">All free tools</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Risk assessments, capability statements and CSV to KML</p>
                        </a>
                        <a
                          href="/signup"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Start a free trial</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">14 days, no credit card required</p>
                        </a>
                        <Link 
                          href="/capability-statement" 
                          prefetch={false}
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Capability Statement Generator</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Create a professional capability statement in minutes</p>
                        </Link>
                        <Link 
                          href="/free-tools/risk-assessment" 
                          prefetch={false}
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Free Machine Risk Assessment Generator</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Generate a compliant risk management report for your plant</p>
                        </Link>
                        <Link
                          href="/free-tools/templates"
                          prefetch={false}
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Free Templates</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Day docket, prestart, site diary and timesheet templates</p>
                        </Link>
                        <Link
                          href="/free-tools/calculators"
                          prefetch={false}
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Free Calculators</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Plant hire rate, machine utilisation and truck loads</p>
                        </Link>
                        <Link
                          href="/free-tools/csv-to-kml"
                          prefetch={false}
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">CSV to KML Converter</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Convert survey control points to Google Earth KML instantly</p>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                  
                {/* Resources Dropdown */}
                <div>
                  <button 
                    onClick={toggleResourcesDropdown}
                    className="w-full flex items-center justify-between py-5 text-left"
                  >
                    <span className="text-[16px] font-medium text-gray-600">Resources</span>
                    <svg 
                      className={`w-6 h-6 text-gray-400 transform transition-transform duration-200 ${
                        isResourcesDropdownOpen ? 'rotate-180' : ''
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Resources Dropdown */}
                  <AnimatePresence>
                    {isResourcesDropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pb-4 pt-2 space-y-3 overflow-hidden"
                      >
                        <a
                          href="/case-studies"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Case studies</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">How real CivDocs customers run dockets, prestarts, invoicing and payroll</p>
                        </a>
                        <a 
                          href="/guides" 
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Guides</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Step-by-step guides to help you get started</p>
                        </a>
                        <a
                          href="/compare"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Compare</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">CivDocs compared with other civil and plant hire software</p>
                        </a>
                        <a
                          href="/blog"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Blog</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Guides on timesheets, prestarts, logbooks and job costs</p>
                        </a>
                        <a
                          href="/pricing"
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Pricing</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Custom pricing based on team and fleet size</p>
                        </a>
                        <a
                          href="/video-tutorials" 
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Video Tutorials</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Watch video tutorials to master CivDocs</p>
                        </a>
                        <a
                          href="/affiliate-partners" 
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Affiliate Partners</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Earn 30% of recurring revenue by partnering with CivDocs</p>
                        </a>
                        <a
                          href="/crank-ai-cheat-sheet" 
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Crank.ai Cheat Sheet</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Quick reference guide for Crank.ai commands and queries</p>
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                  
                {/* Support Dropdown */}
                <div>
                  <button 
                    onClick={toggleSupportDropdown}
                    className="w-full flex items-center justify-between py-5 text-left"
                  >
                    <span className="text-[16px] font-medium text-gray-600">Support</span>
                    <svg 
                      className={`w-6 h-6 text-gray-400 transform transition-transform duration-200 ${
                        isSupportDropdownOpen ? 'rotate-180' : ''
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Support Dropdown */}
                  <AnimatePresence>
                    {isSupportDropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pb-4 pt-2 space-y-3 overflow-hidden"
                      >
                        <a 
                          href="/support" 
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">FAQs and Support</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">Reach out if you have any questions or require help</p>
                        </a>
                        <a
                          href="/support?inquiry=enterprise" 
                          onClick={closeMobileMenu}
                          className="block rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-in-out"
                        >
                          <h3 className="text-[16px] font-semibold text-[#111827] leading-[1.25] tracking-[-0.01em]">Enterprise enquiries</h3>
                          <p className="mt-[4px] text-[14px] font-normal text-[#6B7280] leading-snug">For large companies with multiple divisions</p>
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Action Buttons */}
                <div className="pt-8 space-y-4">
                  <Link
                    href="/signup"
                    onClick={closeMobileMenu}
                    className="block w-full rounded-full py-4 text-lg font-semibold text-white bg-gradient-to-r from-[#FF8C32] to-[#F5B041] hover:shadow-lg transition-all duration-300 text-center"
                  >
                    Start free trial
                  </Link>
                  <a
                    href={appLoginUrl}
                    onClick={closeMobileMenu}
                    className="block w-full rounded-full py-3.5 text-base font-semibold text-[#1E1E1E] border-2 border-gray-200 hover:border-[#FF8C32] hover:text-[#FF8C32] transition-all duration-300 text-center"
                  >
                    Log in
                  </a>
                  
                  <p className="text-center text-sm font-semibold text-[#FF8C32] pt-2 animate-pulse-glow">No credit card required</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}







