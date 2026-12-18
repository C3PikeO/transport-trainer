// ---------- ADR dangerous goods driver course (Dec 2026) ----------
// Built on DVSA's ADR driver training syllabus (core, packages, tanks, classes). Facts checked against GOV.UK, HSE (CDG manual) and ADR.
// Units are pushed onto PATH with c:"adr"; app.js keeps them out of the TM CPC readiness, mocks and quick tests.
Object.assign(SRC,{
 ad_gov:["GOV.UK: Become a qualified dangerous goods (ADR) driver","https://www.gov.uk/become-dangerous-goods-driver"],
 ad_stay:["GOV.UK: ADR driver, staying qualified","https://www.gov.uk/become-dangerous-goods-driver/staying-qualified"],
 ad_syl:["GOV.UK: Dangerous goods (ADR) driver training syllabus","https://www.gov.uk/government/publications/dangerous-goods-adr-driver-training-syllabus/dangerous-goods-adr-driver-training"],
 ad_run:["GOV.UK: Run ADR driver training courses","https://www.gov.uk/guidance/run-dangerous-goods-adr-driver-training-courses"],
 ad_drv:["GOV.UK: Driving dangerous goods and special loads","https://www.gov.uk/guidance/driving-dangerous-goods-and-special-loads"],
 ad_crew:["HSE: CDG manual, crew and vehicle","https://www.hse.gov.uk/cdg/manual/crew.htm"],
 ad_exm:["HSE: CDG manual, main exemptions","https://www.hse.gov.uk/cdg/manual/exemptions.htm"],
 ad_cons:["HSE: CDG manual, consignment procedures","https://www.hse.gov.uk/cdg/manual/consignment.htm"],
 ad_faq:["HSE: Carriage of dangerous goods FAQs","https://www.hse.gov.uk/cdg/faqs.htm"],
 ad_hse:["HSE: Carriage of dangerous goods","https://www.hse.gov.uk/cdg/index.htm"],
 ad_switch:["HSE: Switch loading and tanker placarding","https://www.hse.gov.uk/cdg/commonproblems/switch.htm"],
 ad_tun:["GOV.UK: ADR tunnel categories","https://www.gov.uk/government/publications/transporting-dangerous-goods-adr-tunnel-categories/adr-tunnel-categories"],
 ad_iiw:["GOV.UK: ADR instructions in writing","https://www.gov.uk/government/publications/adr/adr-instructions-in-writing"],
 ad_cdg:["Carriage of Dangerous Goods and Use of Transportable Pressure Equipment Regulations 2009","https://www.legislation.gov.uk/uksi/2009/1348/contents"],
 ad_unece:["UNECE: About the ADR","https://unece.org/about-adr"]
});
Object.assign(T,{
 adlaw:"What ADR is and who does what",adcard:"Your ADR card, the course and the exams",adexm:"Small loads, limited and excepted quantities",adsec:"Security and enforcement",
 adcls:"Classes, UN numbers and packing groups",adgas:"Class 2: gases",adflm:"Class 3: flammable liquids",adsol:"Classes 4 and 5: solids, oxidisers and peroxides",adtox:"Classes 6 to 9: toxic, infectious, radioactive, corrosive and the rest",
 adpkg:"Packages, labels and marks",adplt:"Placards, orange plates and hazard numbers",addoc:"Documents and instructions in writing",
 adequ:"Equipment on the vehicle",adload:"Loading, mixed loads and rules on the road",adtun:"Tunnels, parking and supervision",
 ademg:"Emergencies, first aid and fire",adtnk:"Tanks and tankers"
});
PATH.push(
 {m:"ADR, the law and your card",c:"adr",k:["adlaw","adcard","adexm","adsec"]},
 {m:"Classes and their hazards",c:"adr",k:["adcls","adgas","adflm","adsol","adtox"]},
 {m:"Packages, marks and paperwork",c:"adr",k:["adpkg","adplt","addoc"]},
 {m:"On the road",c:"adr",k:["adequ","adload","adtun"]},
 {m:"Emergencies and tanks",c:"adr",k:["ademg","adtnk"]}
);
Object.assign(NOTES,{
 adlaw:{s:"ad_hse",b:["ADR is the European agreement on carrying dangerous goods by road. In Great Britain it applies to domestic journeys too, through the Carriage of Dangerous Goods Regulations 2009 (CDG).","Everyone in the chain has duties: consignor, packer, loader, filler, carrier, driver, unloader and consignee.","The carrier checks the goods are allowed, the documents are on board, the vehicle isn't visibly damaged or leaking, and the plates, placards and equipment are right.","Firms that consign, carry, pack, load, fill or unload dangerous goods must appoint a Dangerous Goods Safety Adviser (DGSA), unless an exemption applies.","Everyone involved must be trained for their role; drivers of most vehicles also need an ADR driver training certificate."]},
 adcard:{s:"ad_stay",b:["You need an ADR card to drive most vehicles carrying dangerous goods. It shows the classes and whether you can drive tanks.","Initial course: core plus packages and/or tanks, plus the classes you'll carry. Each module has its own multiple-choice exam, usually on the last day.","A failed module can be resat within 16 weeks without retraining.","The card lasts 5 years. Refresher training can start up to 1 year before expiry; pass in that year and the new card runs 5 years from the old expiry date.","Take the refresher exam at least 2 weeks before expiry. If the card expires you must do the full initial course again.","Up to 14 hours of dangerous goods training can count towards Driver CPC."]},
 adexm:{s:"ad_exm",b:["Small loads (ADR 1.1.3.6): add up each transport category's quantity times its multiplier: category 1 x 50, category 2 x 3, category 3 x 1. Up to 1,000 points you can use the exemption. Category 0 has no exemption; category 4 is unlimited.","Under the small load exemption you still need: general awareness training, one 2 kg dry powder extinguisher and proper stowage. No ADR card or orange plates.","Not available for tanks or bulk.","Limited quantities (LQ): small inner packs in strong outer packages (max 30 kg gross, 20 kg for shrink-wrapped trays) with the LQ mark. Vehicles over 12 tonnes carrying more than 8 tonnes of LQ show the LQ mark front and rear.","Excepted quantities (EQ): very small amounts (codes E1 to E5), marked with the EQ mark."]},
 adsec:{s:"ad_crew",b:["Everyone involved must have security awareness training (ADR 1.10).","Each crew member must carry photo ID.","High consequence dangerous goods (for example some explosives and toxic gases in bulk) need a security plan and measures to stop theft or misuse.","In GB, HSE enforces at premises; DVSA and the police enforce at the roadside. Vehicles can be stopped and prohibited until faults are put right.","Report anything suspicious: strangers near the vehicle, someone asking about the load or route."]},
 adcls:{s:"ad_hse",b:["Nine classes: 1 explosives, 2 gases, 3 flammable liquids, 4 flammable solids, 5 oxidisers and organic peroxides, 6 toxic and infectious, 7 radioactive, 8 corrosive, 9 miscellaneous.","Every entry has a 4-digit UN number and a proper shipping name, e.g. UN 1203 PETROL.","Packing groups show the degree of danger: I high, II medium, III low.","Table A of ADR (chapter 3.2) gives each UN number's class, packing group, labels, transport category, tunnel code and special rules."]},
 adgas:{s:"ad_faq",b:["2.1 flammable gas, 2.2 non-flammable non-toxic gas, 2.3 toxic gas.","Gases can be compressed, liquefied, refrigerated liquefied (very cold) or dissolved (acetylene).","A cylinder heated in a fire can burst; a BLEVE is a boiling liquid expanding vapour explosion.","Gases can push out the oxygen in a closed van (asphyxiation). Ventilate, or mark the doors: WARNING NO VENTILATION OPEN WITH CAUTION.","Secure cylinders so they can't move; carry LPG upright. Never carry cylinders in the cab (except extinguishers)."]},
 adflm:{s:"ad_hse",b:["Flammable liquids have a flash point of 60°C or less.","Packing group I: initial boiling point 35°C or less. II: flash point below 23°C. III: flash point 23°C to 60°C.","Petrol is UN 1203, HIN 33; diesel is UN 1202, HIN 30.","Vapour is heavier than air: it flows along the ground and gathers in low places and drains.","Static electricity can ignite vapour: bond and earth when loading tanks."]},
 adsol:{s:"ad_hse",b:["4.1 flammable solids, self-reactive substances and desensitised explosives.","4.2 substances liable to spontaneous combustion (heat up in air).","4.3 substances that give off flammable gas in contact with water: keep dry, never use water.","5.1 oxidisers give off oxygen and make fires burn fiercely, e.g. ammonium nitrate, hydrogen peroxide.","5.2 organic peroxides are unstable; some need temperature control because of their SADT (self-accelerating decomposition temperature)."]},
 adtox:{s:"ad_hse",b:["6.1 toxic: harmful if swallowed, breathed in or absorbed through the skin. Keep away from food.","6.2 infectious: Category A (UN 2814/2900) can cause serious disease; Category B is UN 3373. Clinical waste is UN 3291.","7 radioactive: needs its own specialist training; placards on both sides and the rear.","8 corrosive: damages skin, eyes and metals.","9 miscellaneous: lithium batteries, environmentally hazardous substances, goods carried hot and others."]},
 adpkg:{s:"ad_cons",b:["UN-approved packaging carries a UN code, e.g. 4G/Y25/S: box, fibreboard, packing groups II and III, 25 kg.","X = packing groups I, II and III; Y = II and III; Z = III only.","Package labels are 100 x 100 mm diamonds with the class number at the bottom.","Other marks: environmentally hazardous substance (dead tree and fish), orientation arrows, LQ and EQ marks.","Plastic packaging is normally limited to 5 years' use."]},
 adplt:{s:"ad_cons",b:["Orange plates: 400 x 300 mm with a 15 mm black border (300 x 120 mm with a 10 mm border on small vehicles).","Packages: plain orange plates front and rear.","Placards are 250 x 250 mm. Vehicles with class 1 or 7 packages show them on both sides and the rear; containers on all four sides; tanks on both sides and the rear.","Tanks show the hazard identification number (HIN) over the UN number. In GB, domestic tankers show an Emergency Action Code and a phone number instead of the HIN.","Cover or remove plates when no dangerous goods are carried. Empty uncleaned tanks keep them."]},
 addoc:{s:"ad_iiw",b:["Transport document: UN number, proper shipping name, label (class), packing group, tunnel code, number and type of packages, quantity, consignor and consignee.","Instructions in writing (4-page standard form): carrier gives them before departure, in a language the crew can read; kept in the cab within easy reach.","Carry your ADR card and photo ID.","Tank and explosives vehicles need a certificate of approval, renewed every year."]},
 adequ:{s:"ad_crew",b:["Extinguishers (dry powder): 2 kg for the cab plus: up to 3.5 t total 4 kg; over 3.5 t to 7.5 t total 8 kg; over 7.5 t total 12 kg (at least one 6 kg). Small loads: one 2 kg.","Extinguishers must be sealed and marked with the next inspection date.","One wheel chock per vehicle (two for an artic or drawbar), two self-standing warning signs.","Each crew member: warning vest, portable lamp (no sparking metal surface), gloves and eye protection.","By label: eye rinse (labels 3 to 9), escape mask (2.3 and 6.1), shovel, drain seal and plastic collecting container (3, 4.1, 4.3, 8 and 9)."]},
 adload:{s:"ad_crew",b:["Secure every package so it can't move; stow so it can't be damaged.","Some labels must not be loaded together (ADR 7.5.2): explosives (other than 1.4S) are the main one.","Toxic and infectious goods are kept away from food: a partition or at least 0.8 m.","No passengers apart from the crew.","No smoking (including e-cigarettes) near or in the vehicle or during handling.","Engine off while loading and unloading unless it drives a pump; parking brake on when parked."]},
 adtun:{s:"ad_tun",b:["Tunnels are categorised A (no restrictions) to E (almost all dangerous goods banned).","The tunnel restriction code on the transport document, e.g. (D/E), shows which tunnels the load can't use.","GB examples: Dartford C, Tyne C, Mersey D, Clyde D, Blackwall E, Rotherhithe E, Silvertown E, Limehouse E.","Loads with supervision rules (S codes) must be supervised or parked in a secure depot or a supervised lorry park.","Never park near a building or crowd when a secure place is available."]},
 ademg:{s:"ad_iiw",b:["After an incident: brakes on, engine off, battery isolated; avoid ignition sources (no smoking, no switching on electrics).","Tell the emergency services, giving as much information as you can about the load.","Put on the warning vest and place the warning signs.","Keep the transport documents ready for the emergency services.","Don't walk into spills, don't touch the goods, stay upwind. Only fight small fires in tyres, brakes or engine; never a fire in the load.","First aid: get help, stay safe, rinse eyes and skin with plenty of water, keep the casualty warm and still."]},
 adtnk:{s:"ad_switch",b:["Tank training is needed for fixed or demountable tanks over 1 m³ and tank containers over 3 m³.","Large shells not divided into sections of 7,500 litres or less must be filled to at least 80% or no more than 20%, to stop surge.","Never fill to the brim: leave room (ullage) for the liquid to expand.","Liquid surge and a high centre of gravity make tankers roll over: brake early, take bends slowly.","Empty uncleaned tanks are treated as full: plates and placards stay on.","Tank vehicles have a certificate of approval tested every year, plus periodic and intermediate tank inspections."]}
});
GLOSS.push(
 ["ADR","The European agreement on the international carriage of dangerous goods by road. In GB it also applies to domestic journeys through CDG 2009."],
 ["CDG 2009","The Carriage of Dangerous Goods and Use of Transportable Pressure Equipment Regulations 2009, which apply ADR in Great Britain."],
 ["DGSA","Dangerous Goods Safety Adviser: a qualified person appointed by firms that consign, carry, pack, load, fill or unload dangerous goods."],
 ["ADR card","The ADR driver training certificate: a photo card showing the classes and whether you can drive tanks. Valid 5 years."],
 ["UN number","Four-digit number identifying a dangerous substance or article, e.g. UN 1203 petrol."],
 ["Proper shipping name","The official name of the goods from ADR Table A, used on documents and packages."],
 ["Packing group","Degree of danger: I high, II medium, III low."],
 ["Transport category","0 to 4, from ADR Table A column 15. Used to work out the small load threshold."],
 ["Small load exemption","ADR 1.1.3.6: loads up to 1,000 points (quantity x multiplier) can be carried with reduced requirements."],
 ["Limited quantity (LQ)","Dangerous goods in small inner packs within set limits, marked with the LQ diamond, carried with very few ADR rules."],
 ["Excepted quantity (EQ)","Very small amounts of dangerous goods (codes E1 to E5), marked with the EQ mark."],
 ["Flash point","The lowest temperature at which a liquid gives off enough vapour to ignite."],
 ["BLEVE","Boiling liquid expanding vapour explosion: a pressure vessel holding a liquefied gas bursts when heated."],
 ["SADT","Self-accelerating decomposition temperature: above it some peroxides and self-reactive substances can break down violently."],
 ["HIN","Hazard identification number on a tanker's orange plate, above the UN number, e.g. 33 over 1203."],
 ["Emergency Action Code (EAC)","GB 'Hazchem' code shown on domestic tankers instead of the HIN, e.g. 3YE for petrol."],
 ["Placard","A 250 x 250 mm hazard diamond on a vehicle, container or tank."],
 ["Orange plate","400 x 300 mm orange rectangle with a black border shown front and rear (and on tanks) when dangerous goods are carried."],
 ["Instructions in writing","The 4-page emergency instructions the carrier gives the crew; kept in the cab."],
 ["Tunnel restriction code","Code on the transport document, e.g. (D/E), showing which tunnel categories the load is banned from."],
 ["Transport unit","A vehicle with no trailer, or a vehicle and its trailer."],
 ["Ullage","The space left in a tank or package for the contents to expand."],
 ["High consequence dangerous goods","Goods that could cause mass casualties or destruction if misused by terrorists; they need a security plan."],
 ["Petroleum Driver Passport","Industry passport needed to load at UK fuel terminals, on top of the ADR card."]
);
