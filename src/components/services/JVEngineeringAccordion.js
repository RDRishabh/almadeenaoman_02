"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import IMAGES from "@/data/images";

const DISCIPLINES = [
  {
    title: "Process Engineering",
    image: IMAGES.project1,
    items: [
      "Preparation of Design Basis",
      "UNISIM, HYSYS & PIPESIM Simulation",
      "Development of PFD, H&M Balance",
      "Develop P&IDs",
      "Process Datasheets",
      "Line Sizing Calculations",
      "Line List and Equipment List",
      "Pump Calculations",
      "Vessel Sizing",
      "Sizing & Rating of Heat Exchangers, Filters",
      "Preparation of Process Instrument Data Sheets",
      "Hydraulic Calculations",
      "Preparation of Operation and Maintenance Manuals",
      "Preparation of Training Manuals",
      "Carry out Safety Reviews",
      "Third-Party HAZOP Chairman services",
    ],
  },
  {
    title: "Piping",
    image: IMAGES.project2,
    items: [
      "Prepare Design Basis",
      "Piping Material Specifications",
      "Plot plans and Equipment layout and Key Plans.",
      "Specifications for Fabrication, Welding, Supports, Hydro test etc.",
      "Pipe wall Thickness Calculations",
      "Branch Reinforcement Calculations",
      "Hot Tap Calculations",
      "Equipment and Piping Modeling.",
      "Nozzle Orientation / Platform and Ladder Requirement Drawings",
      "Tie in Schedule",
      "Piping General Arrangement drawings",
      "Isometric drawings with Bill of material",
      "Piping Load Data for design of Pipe Racks / Trestles / Pipe Supports",
      "Pipe Support Engineering",
      "Stress Analysis using CAESAR II / CAEPIPE",
      "Piping Material Take Off (MTO) and Requisitions",
      "Interface with Other Discipline",
      "3D modeling using PDMS, PDS",
      "Interference Clash Checking",
      "Scope of work for Installation",
    ],
  },
  {
    title: "Mechanical",
    image: IMAGES.project3,
    items: [
      "Preparation of Data Sheets",
      "Specifications, Drawings, etc.",
      "Carry out Design Calculations",
      "Prepare Bill of Materials",
      "Prepare MR, PR, and Technical clarifications",
      "Technical Bid Evaluation & Prepare PO",
      "Review and approve Vendor Drawings",
      "Scope of work for Installation",
      "Design of Floating Roof Tank. Electrostatic Oil Treaters (EOTs), Column Internals etc.",
    ],
  },
  {
    title: "Instrumentation",
    image: IMAGES.project4,
    items: [
      "Design Preparation",
      "Develop Design Basis",
      "Configure DCS, ESD, and F&G Systems",
      "Create Control System Architectural Diagram",
      "Data Sheet and Specification:",
      "Generate Data Sheets and Specifications for instruments",
      "Procurement Documentation:",
      "Prepare MR, Technical Clarifications, Bid Evaluation, and PO for Instruments",
      "Drawing and Layout Development:",
      "Develop Instrument/JB location, F&G Detector location, Control Room layouts, JB Wiring, Loop, and Interconnection Diagrams",
      "Create Instrument erection/installation drawings",
    ],
  },
  {
    title: "Civil / Structural",
    image: IMAGES.project1,
    items: [
      "Structural analysis and Design using STAAD Pro.",
      "Calculation for Foundation, Pile, and Supports.",
      "Foundation and RCC design.",
      "Bulk Material Take Off.",
      "Preparation of Structural detailed drawings and design documents.",
      "Preparation of Structural Fabrication Drawings.",
      "Material Requisition.",
      "Tank Foundation Layouts."
    ],
  },
  {
    title: "Electrical",
    image: IMAGES.project2,
    items: [
      "Develop Design Basis",
      "Conceptual Design for Electrical System",
      "Key SLD and SLD for electrical load distribution",
      "Design protection and control schemes",
      "Generate Data Sheets for HV & LV Equipment",
      "Hazardous Area Classification and Selection of Electrical Equipment",
      "Prepare Tender documents and tender for major Electrical Equipment",
      "Specify various packages",
      "Create Load List and Cable List",
      "Prepare Substation/Electrical Equipment Layout, Cable trench/Tray layouts, Plant Earthing         Layouts, Lightning protection layouts, Cable Routing Layouts, Lighting Layouts, etc.",
      "Develop Interconnection/Terminal Wiring diagrams",
      "Conduct Load Flow Studies, Protection Studies, and Cathodic Protection (CP) design using ETAP software",
    ],
  },
  {
    title: "Pipeline Engineering",
    image: IMAGES.project3,
    items: [
      "Route Study, Selection of Route, and Development of Route Maps",
      "Hydraulic Study and Sizing of Pipelines",
      "Preparation of PFD, P & IDs",
      "Field Layout",
      "Site Plans",
      "Pipeline Thickness Calculations",
      "Typical HDD Road crossing /ROW section details",
      "Pipeline Alignment sheets",
      "Pipeline Road/Rail Crossing Calculations and Section Details of Crossing.",
      "Pipeline Buoyancy Calculations",
      "Pipeline Upheaval Buckling Calculations",
      "Static Stress Analysis",
      "Material Take Off.",
      "Requisition of 5D bends, Barred Tees, Isolation Joints, etc.",
      "Block Valve station design",
      "Anchor Block Design",
      "SPRS, PPRS, and Pumping stations.",
      "Specification of Equipment",
      "Specification of Pipeline Valves, Pipeline construction, Protective Coating, Pipeline welding, Radiographic inspection, dewatering of pipelines, and Hydro testing of pipelines.",
      "Datasheet for Pipeline Valves",
      "Corrosion Studies and Cathodic Protection",
      "ITB for Construction",
    ],
  },
];

export default function JVEngineeringAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <section className="pb-28 bg-[#0B0D10] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-playfair text-[#F6F1E8] mb-12 text-center">
          Detailed <span className="text-[#C8A96A]">Engineering Expertise</span>
        </h2>

        <div className="space-y-4">
          {DISCIPLINES.map((d, idx) => {
            const isOpen = open === idx;

            return (
              <div
                key={idx}
                className="bg-[#13161C] border border-white/5 rounded-xl overflow-hidden"
              >
                {/* Header */}
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center p-6"
                >
                  <span className="text-[#F6F1E8] font-manrope font-medium">
                    {d.title}
                  </span>
                  <span className="text-[#C8A96A]">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                {/* Expandable Content */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "max-h-[900px] opacity-100"
                      : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 px-6 pb-6">
                    {/* Image */}
                    <div className="md:col-span-5">
                      <div className="relative rounded-lg overflow-hidden border border-white/10 h-full">
                        <img
                          src={d.image}
                          alt={d.title}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0D10]/60 via-transparent to-transparent" />
                      </div>
                    </div>

                    {/* Items */}
                    <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {d.items.map((item, i) => (
                        <div
                          key={i}
                          className="text-[#7C818A] font-manrope text-sm flex items-start gap-2"
                        >
                          <span className="text-[#C8A96A] mt-[2px]">▸</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
