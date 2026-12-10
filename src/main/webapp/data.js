function octDate(day, hour) {
    return new Date(2026, 9, day, hour).toISOString();
}

const TECHNICIANS = [
    { id: "T1", name: "Dana Whitfield", specialty: "Laptops and screens" },
    { id: "T2", name: "Marcus Reed", specialty: "Hardware and parts" },
    { id: "T3", name: "Jenna Park", specialty: "Software and viruses" },
    { id: "T4", name: "Luis Ortega", specialty: "Data recovery" },
    { id: "T5", name: "Kevin Asante", specialty: "Desktop diagnostics" }
];

const SEED_TICKETS = [
    {
        number: "1001",
        firstName: "Maria",
        lastName: "Lopez",
        email: "maria.lopez@example.com",
        phone: "555-0101",
        contactMethod: "email",
        deviceType: "Laptop",
        brand: "HP",
        model: "Pavilion 15",
        problem: "Screen flickers. Started after a Windows update and gets worse when the lid is moved.",
        technicians: ["T1"],
        status: "Closed",
        created: octDate(19, 9),
        closed: octDate(24, 16),
        customerNotes: [
            { text: "We found a loose display cable and are replacing it.", date: octDate(20, 11) },
            { text: "Repair done. Your laptop is ready for pickup.", date: octDate(24, 16) }
        ],
        internalNotes: [
            { text: "Display cable worn at hinge. Ordered part #DC-220.", date: octDate(19, 14) }
        ]
    },
    {
        number: "1002",
        firstName: "James",
        lastName: "Carter",
        email: "james.carter@example.com",
        phone: "555-0102",
        contactMethod: "text",
        deviceType: "Desktop",
        brand: "Dell",
        model: "OptiPlex 7010",
        problem: "Will not power on. No lights or fans after a storm knocked out the power last week.",
        technicians: ["T2", "T5"],
        status: "Closed",
        created: octDate(19, 10),
        closed: octDate(23, 15),
        customerNotes: [
            { text: "Your power supply failed. We installed a new one.", date: octDate(23, 10) }
        ],
        internalNotes: [
            { text: "PSU dead. Replaced with 650W unit. Motherboard OK.", date: octDate(22, 13) }
        ]
    },
    {
        number: "1003",
        firstName: "Priya",
        lastName: "Shah",
        email: "priya.shah@example.com",
        phone: "555-0103",
        contactMethod: "email",
        deviceType: "Laptop",
        brand: "Lenovo",
        model: "IdeaPad 5",
        problem: "Spilled coffee on the keyboard. The E, R and T keys do not work.",
        technicians: ["T1", "T2"],
        status: "Waiting",
        created: octDate(20, 13),
        customerNotes: [
            { text: "A new keyboard is on order. It should arrive in 3 to 5 days.", date: octDate(22, 9) }
        ],
        internalNotes: [
            { text: "Liquid damage limited to keyboard. Board cleaned.", date: octDate(21, 15) },
            { text: "Keyboard ordered from supplier. Tracking in email.", date: octDate(22, 9) }
        ]
    },
    {
        number: "1004",
        firstName: "Tom",
        lastName: "Nguyen",
        email: "tom.nguyen@example.com",
        phone: "555-0104",
        contactMethod: "text",
        deviceType: "Desktop",
        brand: "CyberPowerPC",
        model: "Gamer Xtreme",
        problem: "Blue screen errors 2 or 3 times a day, usually while gaming.",
        technicians: ["T5", "T3"],
        status: "In Progress",
        created: octDate(21, 11),
        customerNotes: [
            { text: "We are running memory and disk tests now.", date: octDate(23, 10) }
        ],
        internalNotes: [
            { text: "Error code MEMORY_MANAGEMENT. Running MemTest overnight.", date: octDate(23, 17) }
        ]
    },
    {
        number: "1005",
        firstName: "Aisha",
        lastName: "Bello",
        email: "aisha.bello@example.com",
        phone: "555-0105",
        contactMethod: "email",
        deviceType: "All-in-One",
        brand: "HP",
        model: "24-cb1000",
        problem: "Very slow startup. Takes about 10 minutes to reach the desktop.",
        technicians: ["T2", "T3"],
        status: "Closed",
        created: octDate(21, 14),
        closed: octDate(25, 12),
        customerNotes: [
            { text: "We upgraded your hard drive to an SSD. Startup now takes under 30 seconds.", date: octDate(25, 12) }
        ],
        internalNotes: [
            { text: "HDD has bad sectors. Customer approved SSD upgrade by phone.", date: octDate(22, 10) }
        ]
    },
    {
        number: "1006",
        firstName: "Daniel",
        lastName: "Kim",
        email: "daniel.kim@example.com",
        phone: "555-0106",
        contactMethod: "text",
        deviceType: "Laptop",
        brand: "ASUS",
        model: "VivoBook 14",
        problem: "Battery will not charge. Charger light is on but the battery stays at 0%.",
        technicians: ["T1"],
        status: "Waiting",
        created: octDate(22, 15),
        customerNotes: [
            { text: "Please call us to approve the battery replacement cost.", date: octDate(24, 11) }
        ],
        internalNotes: [
            { text: "Battery reports 0 cycles left. Quote sent: $89.", date: octDate(24, 10) }
        ]
    },
    {
        number: "1007",
        firstName: "Sofia",
        lastName: "Rossi",
        email: "sofia.rossi@example.com",
        phone: "555-0107",
        contactMethod: "email",
        deviceType: "Desktop",
        brand: "Acer",
        model: "Aspire TC-1780",
        problem: "Pop-ups and strange ads. The browser home page changed by itself.",
        technicians: ["T3"],
        status: "In Progress",
        created: octDate(23, 9),
        customerNotes: [],
        internalNotes: [
            { text: "Found adware in browser extensions. Running full scan.", date: octDate(24, 14) }
        ]
    },
    {
        number: "1008",
        firstName: "Liam",
        lastName: "O'Brien",
        email: "liam.obrien@example.com",
        phone: "555-0108",
        contactMethod: "text",
        deviceType: "Desktop",
        brand: "iBUYPOWER",
        model: "Slate MR",
        problem: "Overheating with loud fans. Shuts off after about 20 minutes of use.",
        technicians: ["T2"],
        status: "In Progress",
        created: octDate(24, 12),
        customerNotes: [
            { text: "Your PC was full of dust. We are cleaning it and replacing the thermal paste.", date: octDate(25, 10) }
        ],
        internalNotes: []
    },
    {
        number: "1009",
        firstName: "Grace",
        lastName: "Okafor",
        email: "grace.okafor@example.com",
        phone: "555-0109",
        contactMethod: "email",
        deviceType: "Laptop",
        brand: "Dell",
        model: "XPS 13",
        problem: "Cracked screen from a drop. Touch still works on the left side.",
        technicians: ["T1"],
        status: "Waiting",
        created: octDate(25, 10),
        customerNotes: [
            { text: "A replacement screen is on order.", date: octDate(26, 15) }
        ],
        internalNotes: [
            { text: "Screen part is backordered. ETA one week.", date: octDate(26, 15) }
        ]
    },
    {
        number: "1010",
        firstName: "Ethan",
        lastName: "Brooks",
        email: "ethan.brooks@example.com",
        phone: "555-0110",
        contactMethod: "text",
        deviceType: "Tablet",
        brand: "Samsung",
        model: "Galaxy Tab A8",
        problem: "Will not charge unless the cable is wiggled.",
        technicians: ["T2", "T1"],
        status: "Closed",
        created: octDate(25, 16),
        closed: octDate(29, 11),
        customerNotes: [
            { text: "We replaced the charging port. Your tablet is ready.", date: octDate(29, 11) }
        ],
        internalNotes: [
            { text: "USB-C port loose. Replaced port board.", date: octDate(28, 14) }
        ]
    },
    {
        number: "1011",
        firstName: "Hannah",
        lastName: "Weiss",
        email: "hannah.weiss@example.com",
        phone: "555-0111",
        contactMethod: "email",
        deviceType: "Laptop",
        brand: "Toshiba",
        model: "Satellite C55",
        problem: "Hard drive clicks and the laptop will not boot. Need family photos recovered.",
        technicians: ["T4", "T5"],
        status: "In Progress",
        created: octDate(26, 11),
        customerNotes: [
            { text: "We are copying your files to a new drive. This can take a day or two.", date: octDate(27, 9) }
        ],
        internalNotes: [
            { text: "Drive has head damage. Imaging slowly with recovery tool.", date: octDate(27, 9) }
        ]
    },
    {
        number: "1012",
        firstName: "Carlos",
        lastName: "Mendez",
        email: "carlos.mendez@example.com",
        phone: "555-0112",
        contactMethod: "text",
        deviceType: "Desktop",
        brand: "Lenovo",
        model: "ThinkCentre M70s",
        problem: "No picture on the monitor. Fans spin but the screen says no signal.",
        technicians: ["T5"],
        status: "Open",
        created: octDate(27, 14),
        customerNotes: [],
        internalNotes: []
    },
    {
        number: "1013",
        firstName: "Mei",
        lastName: "Chen",
        email: "mei.chen@example.com",
        phone: "555-0113",
        contactMethod: "email",
        deviceType: "Laptop",
        brand: "Apple",
        model: "MacBook Air M1",
        problem: "Wi-Fi keeps dropping. Other devices at home work fine.",
        technicians: [],
        status: "Open",
        created: octDate(28, 10),
        customerNotes: [],
        internalNotes: [
            { text: "Check wireless card antenna leads first.", date: octDate(28, 12) }
        ]
    },
    {
        number: "1014",
        firstName: "Noah",
        lastName: "Patel",
        email: "noah.patel@example.com",
        phone: "555-0114",
        contactMethod: "text",
        deviceType: "All-in-One",
        brand: "Lenovo",
        model: "IdeaCentre AIO 3",
        problem: "Wants a memory upgrade to 16GB for school work.",
        technicians: [],
        status: "Open",
        created: octDate(29, 9),
        customerNotes: [],
        internalNotes: []
    },
    {
        number: "1015",
        firstName: "Olivia",
        lastName: "Grant",
        email: "olivia.grant@example.com",
        phone: "555-0115",
        contactMethod: "email",
        deviceType: "Laptop",
        brand: "Microsoft",
        model: "Surface Laptop 4",
        problem: "Left hinge snapped. The screen wobbles when opened.",
        technicians: [],
        status: "Open",
        created: octDate(30, 8),
        customerNotes: [],
        internalNotes: []
    }
];
