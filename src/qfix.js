/* Question clean-up (23 Dec 2026): in-place rewrites by id (never delete or reorder rows). Loaded after every bank, before app.js. */
{const M=Object.fromEntries(Q.map(q=>[q.id,q])),X=(id,o)=>{if(M[id])Object.assign(M[id],o);else console.warn("qfix: no",id)};
/* right answers that stood out by length */
X("q621",{o:["2am to 6am, and early afternoon","6am to 10am, and mid-evening","Late morning, and early evening","Straight after a break or meal"],w:["Alertness is usually rising then.","Those are usually more alert times.","A break normally helps."]});
X("q750",{o:["Someone else holds the worker's passport","The worker asks to swap a night shift","The worker belongs to a trade union","The worker asks for payslips by email"]});
X("a5",{o:["An annual report on dangerous goods activities","A full set of new instructions in writing","A personal risk assessment for each driver","The firm's operator licence renewal forms"]});
X("a8",{o:["General awareness, function-specific and safety","The full ADR driver course and its exam","A first aid at work certificate every year","The DGSA's own qualification, or its equal"]});
X("a124",{o:["While loading and unloading, unless it runs the pump","Only while loading at a fuel terminal, by day or night","Only at night, when the vehicle's lights are switched on","Never: it has to run while the vehicle is unloading"]});
X("a138",{o:["A vehicle park with an attendant who's been told","A busy high street with marked parking bays","A road beside a school or college, out of hours","A quiet side road on a housing estate at night"]});
X("a140",{o:["Apply the brakes, stop the engine and isolate the battery","Phone your manager and ask what you should do next","Open the load doors to see which packages are damaged","Drive the vehicle to the nearest lay-by straight away"]});
X("a2080",{o:["Take the glove off carefully and rinse with plenty of water","Keep working, as the glove is there to protect your hand","Wipe the glove dry on your trousers and carry on working","Pour vinegar over the glove, to neutralise the caustic soda"]});
X("g3085",{o:["Escape masks, eye rinse, shovel, drain seal, container","A warning vest for each crew member and nothing more","Fire extinguishers, a wheel chock and two warning signs","A radiation monitor, a dosimeter and a spill blanket"]});
X("g3086",{o:["UN 3006, the column 5 labels and any other marks needed","The consignor's name and address, and the word TOXIC","A class 9 label and the environmentally hazardous mark","An orange plate on two sides, showing the HIN and UN number"]});
/* near-duplicates turned into applied questions */
/* one-word reasons spelt out */
Q.forEach(q=>{if(!q.w)return;q.w=q.w.map((w,i)=>{const m=/^(\d(?:\.\d)?)\.?$/.exec(w.trim());if(m)return `That's class ${m[1]}.`;
 const t=w.trim();return ({"Not a thing.":"There's no such rule or document.","Not a rule.":"No rule says that.","Any age.":"It can affect people of any age.","No such rule.":"No rule says that.","Too short.":"The real figure is longer than that.","Too long.":"The real figure is shorter than that.","Too low.":"The real figure is higher.","Too high.":"The real figure is lower.","Not required.":"The rules don't ask for this.","The opposite.":"It's the other way round.","Reversed.":"It's the other way round.","Wrong way round.":"It's the other way round.","Too few.":"It takes more than that.","Too many.":"It takes fewer than that."})[t]||w})})/* notes under a wrong answer that talked about a different option (2 Jan 2027, every note read against its own option) */
X("q324",{w:["Those were the old rates and threshold.","There's no flat 10% rate.","£12,570 is where income tax starts, not employer's National Insurance."]});
X("q327",{w:["Germany charges per kilometre, not a yearly sticker.","Foreign lorries pay too.","It's charged by distance, not by the day."]});
X("q424",{w:["A bank loan isn't a requirement; finance is shown as available money.","Good repute is only one of four, and licences aren't on the list.","Good repute is missing, and one lorry is enough."]});
X("q463",{w:["That's Part 1 and Part 2.","That's Part 3.","That's in Part 1, with the theory."]});
X("g4008",{w:["That's the periodic inspection of a fixed tank.","That's the periodic inspection of a tank-container.","An approval always has an end date."]});
}
