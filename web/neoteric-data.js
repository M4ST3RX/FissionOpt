(function(root) {
root.NEOTERIC_CONFIG = {
  "pack": "Project Infinity 0.1",
  "mod": "NuclearCraft Neoteric",
  "modVersion": "1.2.36",
  "minecraft": "1.20.1",
  "fission": {
    "minSize": 3,
    "maxSize": 26,
    "heatCapacity": 1000000.0,
    "heatMultiplier": 1.0,
    "heatMultiplierCap": 3.0,
    "moderatorFeMultiplier": 16.666666667,
    "moderatorHeatMultiplier": 33.33333333,
    "feGenerationMultiplier": 10.0,
    "energyGenerationMultiplier": 1.0,
    "fuelHeatMultiplier": 1.0,
    "fuelDepletionMultiplier": 1.0,
    "activeHeatsinkPrime": true,
    "activeHeatsinkCoolantPerTick": 10,
    "supportsBoilingMode": false
  },
  "moderators": [
    {
      "key": "graphite",
      "block": "nuclearcraft:graphite_block",
      "label": "Graphite"
    },
    {
      "key": "beryllium",
      "block": "nuclearcraft:beryllium_block",
      "label": "Beryllium"
    }
  ],
  "irradiators": [
    {
      "key": "irradiator",
      "block": "nuclearcraft:fission_reactor_irradiation_chamber",
      "label": "Irradiation Chamber",
      "strength": 1
    },
    {
      "key": "pile_irradiator",
      "block": "nuclearcraft:fission_reactor_pile-driver_irradiation_chamber",
      "label": "Pile-Driver Irradiation Chamber",
      "strength": 5
    }
  ],
  "heatSinks": [
    {
      "key": "aluminum",
      "block": "nuclearcraft:aluminum_heat_sink",
      "heat": 175,
      "active": false,
      "rules": [
        "quartz_heat_sink",
        "lapis_heat_sink"
      ]
    },
    {
      "key": "arsenic",
      "block": "nuclearcraft:arsenic_heat_sink",
      "heat": 135,
      "active": false,
      "rules": [
        "#nuclearcraft:moderators>3"
      ]
    },
    {
      "key": "boron",
      "block": "nuclearcraft:boron_heat_sink",
      "heat": 160,
      "active": false,
      "rules": [
        "quartz_heat_sink",
        "#nuclearcraft:fission_reactor_casing|#nuclearcraft:moderators"
      ]
    },
    {
      "key": "carobbiite",
      "block": "nuclearcraft:carobbiite_heat_sink",
      "heat": 140,
      "active": false,
      "rules": [
        "end_stone_heat_sink",
        "fission_reactor_irradiation_chamber"
      ]
    },
    {
      "key": "cobalt",
      "block": "nuclearcraft:cobalt_heat_sink",
      "heat": 75,
      "active": false,
      "rules": [
        "fission_reactor_irradiation_chamber"
      ]
    },
    {
      "key": "copper",
      "block": "nuclearcraft:copper_heat_sink",
      "heat": 80,
      "active": false,
      "rules": [
        "glowstone_heat_sink"
      ]
    },
    {
      "key": "cryotheum",
      "block": "nuclearcraft:cryotheum_heat_sink",
      "heat": 160,
      "active": false,
      "rules": [
        "fission_reactor_solid_fuel_cell>2"
      ]
    },
    {
      "key": "diamond",
      "block": "nuclearcraft:diamond_heat_sink",
      "heat": 150,
      "active": false,
      "rules": [
        "water_heat_sink",
        "quartz_heat_sink"
      ]
    },
    {
      "key": "emerald",
      "block": "nuclearcraft:emerald_heat_sink",
      "heat": 160,
      "active": false,
      "rules": [
        "fission_reactor_solid_fuel_cell",
        "#nuclearcraft:moderators"
      ]
    },
    {
      "key": "end_stone",
      "block": "nuclearcraft:end_stone_heat_sink",
      "heat": 40,
      "active": false,
      "rules": [
        "enderium_heat_sink"
      ]
    },
    {
      "key": "enderium",
      "block": "nuclearcraft:enderium_heat_sink",
      "heat": 120,
      "active": false,
      "rules": [
        "#nuclearcraft:fission_reactor_casing^3"
      ]
    },
    {
      "key": "fluorite",
      "block": "nuclearcraft:fluorite_heat_sink",
      "heat": 160,
      "active": false,
      "rules": [
        "gold_heat_sink",
        "prismarine_heat_sink"
      ]
    },
    {
      "key": "glowstone",
      "block": "nuclearcraft:glowstone_heat_sink",
      "heat": 130,
      "active": false,
      "rules": [
        "#nuclearcraft:moderators>2"
      ]
    },
    {
      "key": "gold",
      "block": "nuclearcraft:gold_heat_sink",
      "heat": 120,
      "active": false,
      "rules": [
        "water_heat_sink",
        "redstone_heat_sink"
      ]
    },
    {
      "key": "iron",
      "block": "nuclearcraft:iron_heat_sink",
      "heat": 80,
      "active": false,
      "rules": [
        "gold_heat_sink"
      ]
    },
    {
      "key": "lapis",
      "block": "nuclearcraft:lapis_heat_sink",
      "heat": 120,
      "active": false,
      "rules": [
        "fission_reactor_solid_fuel_cell",
        "#nuclearcraft:fission_reactor_casing"
      ]
    },
    {
      "key": "lead",
      "block": "nuclearcraft:lead_heat_sink",
      "heat": 60,
      "active": false,
      "rules": [
        "iron_heat_sink"
      ]
    },
    {
      "key": "liquid_helium",
      "block": "nuclearcraft:liquid_helium_heat_sink",
      "heat": 140,
      "active": false,
      "rules": [
        "redstone_heat_sink",
        "#nuclearcraft:fission_reactor_casing"
      ]
    },
    {
      "key": "liquid_nitrogen",
      "block": "nuclearcraft:liquid_nitrogen_heat_sink",
      "heat": 185,
      "active": false,
      "rules": [
        "copper_heat_sink",
        "purpur_heat_sink"
      ]
    },
    {
      "key": "lithium",
      "block": "nuclearcraft:lithium_heat_sink",
      "heat": 130,
      "active": false,
      "rules": [
        "lead_heat_sink-2"
      ]
    },
    {
      "key": "magnesium",
      "block": "nuclearcraft:magnesium_heat_sink",
      "heat": 110,
      "active": false,
      "rules": [
        "#nuclearcraft:fission_reactor_casing",
        "#nuclearcraft:moderators"
      ]
    },
    {
      "key": "manganese",
      "block": "nuclearcraft:manganese_heat_sink",
      "heat": 150,
      "active": false,
      "rules": [
        "fission_reactor_solid_fuel_cell>2"
      ]
    },
    {
      "key": "nether_brick",
      "block": "nuclearcraft:nether_brick_heat_sink",
      "heat": 70,
      "active": false,
      "rules": [
        "obsidian_heat_sink"
      ]
    },
    {
      "key": "netherite",
      "block": "nuclearcraft:netherite_heat_sink",
      "heat": 150,
      "active": false,
      "rules": [
        "obsidian_heat_sink",
        "fission_reactor_irradiation_chamber"
      ]
    },
    {
      "key": "obsidian",
      "block": "nuclearcraft:obsidian_heat_sink",
      "heat": 40,
      "active": false,
      "rules": [
        "glowstone_heat_sink-2"
      ]
    },
    {
      "key": "platinum",
      "block": "nuclearcraft:platinum_heat_sink",
      "heat": 180,
      "active": false,
      "rules": [
        "fission_reactor_irradiation_chamber",
        "#nuclearcraft:moderators"
      ]
    },
    {
      "key": "prismarine",
      "block": "nuclearcraft:prismarine_heat_sink",
      "heat": 115,
      "active": false,
      "rules": [
        "water_heat_sink"
      ]
    },
    {
      "key": "purpur",
      "block": "nuclearcraft:purpur_heat_sink",
      "heat": 95,
      "active": false,
      "rules": [
        "#nuclearcraft:fission_reactor_casing",
        "iron_heat_sink"
      ]
    },
    {
      "key": "quartz",
      "block": "nuclearcraft:quartz_heat_sink",
      "heat": 90,
      "active": false,
      "rules": [
        "#nuclearcraft:moderators"
      ]
    },
    {
      "key": "redstone",
      "block": "nuclearcraft:redstone_heat_sink",
      "heat": 90,
      "active": false,
      "rules": [
        "fission_reactor_solid_fuel_cell"
      ]
    },
    {
      "key": "silver",
      "block": "nuclearcraft:silver_heat_sink",
      "heat": 170,
      "active": false,
      "rules": [
        "glowstone_heat_sink>2",
        "tin_heat_sink|fission_reactor_irradiation_chamber"
      ]
    },
    {
      "key": "slime",
      "block": "nuclearcraft:slime_heat_sink",
      "heat": 145,
      "active": false,
      "rules": [
        "water_heat_sink",
        "lead_heat_sink"
      ]
    },
    {
      "key": "tin",
      "block": "nuclearcraft:tin_heat_sink",
      "heat": 120,
      "active": false,
      "rules": [
        "lapis_heat_sink-2"
      ]
    },
    {
      "key": "villiaumite",
      "block": "nuclearcraft:villiaumite_heat_sink",
      "heat": 180,
      "active": false,
      "rules": [
        "redstone_heat_sink",
        "end_stone_heat_sink"
      ]
    },
    {
      "key": "water",
      "block": "nuclearcraft:water_heat_sink",
      "heat": 60,
      "active": false,
      "rules": [
        "fission_reactor_solid_fuel_cell|#nuclearcraft:moderators"
      ]
    },
    {
      "key": "active_cryotheum",
      "block": "nuclearcraft:active_cryotheum_heat_sink",
      "heat": 480,
      "active": true,
      "rules": [
        "fission_reactor_solid_fuel_cell>2"
      ]
    },
    {
      "key": "active_enderium",
      "block": "nuclearcraft:active_enderium_heat_sink",
      "heat": 360,
      "active": true,
      "rules": [
        "#nuclearcraft:fission_reactor_casing^3"
      ]
    },
    {
      "key": "active_liquid_helium",
      "block": "nuclearcraft:active_liquid_helium_heat_sink",
      "heat": 420,
      "active": true,
      "rules": [
        "redstone_heat_sink",
        "#nuclearcraft:fission_reactor_casing"
      ]
    },
    {
      "key": "active_liquid_nitrogen",
      "block": "nuclearcraft:active_liquid_nitrogen_heat_sink",
      "heat": 555,
      "active": true,
      "rules": [
        "copper_heat_sink",
        "purpur_heat_sink"
      ]
    },
    {
      "key": "active_redstone",
      "block": "nuclearcraft:active_redstone_heat_sink",
      "heat": 270,
      "active": true,
      "rules": [
        "fission_reactor_solid_fuel_cell"
      ]
    },
    {
      "key": "active_water",
      "block": "nuclearcraft:active_water_heat_sink",
      "heat": 250,
      "active": true,
      "rules": [
        "fission_reactor_solid_fuel_cell|#nuclearcraft:moderators"
      ]
    }
  ],
  "fuels": [
    {
      "group": "americium",
      "name": "hea-242",
      "subtype": "",
      "label": "HEA-242",
      "variant": "Base",
      "key": [
        "fuel",
        "americium",
        "hea-242",
        ""
      ],
      "energy": 1536,
      "heat": 564.0,
      "criticality": 32,
      "depletion": 92,
      "efficiency": 140
    },
    {
      "group": "americium",
      "name": "hea-242",
      "subtype": "_ox",
      "label": "HEA-242 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "americium",
        "hea-242",
        "ox"
      ],
      "energy": 2150,
      "heat": 705.0,
      "criticality": 35,
      "depletion": 83,
      "efficiency": 133
    },
    {
      "group": "americium",
      "name": "hea-242",
      "subtype": "_ni",
      "label": "HEA-242 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "americium",
        "hea-242",
        "ni"
      ],
      "energy": 2457,
      "heat": 1058.0,
      "criticality": 43,
      "depletion": 66,
      "efficiency": 131
    },
    {
      "group": "americium",
      "name": "hea-242",
      "subtype": "_za",
      "label": "HEA-242 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "americium",
        "hea-242",
        "za"
      ],
      "energy": 1920,
      "heat": 776.0,
      "criticality": 28,
      "depletion": 87,
      "efficiency": 131
    },
    {
      "group": "americium",
      "name": "lea-242",
      "subtype": "",
      "label": "LEA-242",
      "variant": "Base",
      "key": [
        "fuel",
        "americium",
        "lea-242",
        ""
      ],
      "energy": 384,
      "heat": 94.0,
      "criticality": 65,
      "depletion": 74,
      "efficiency": 135
    },
    {
      "group": "americium",
      "name": "lea-242",
      "subtype": "_ox",
      "label": "LEA-242 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "americium",
        "lea-242",
        "ox"
      ],
      "energy": 537,
      "heat": 117.5,
      "criticality": 71,
      "depletion": 67,
      "efficiency": 128
    },
    {
      "group": "americium",
      "name": "lea-242",
      "subtype": "_ni",
      "label": "LEA-242 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "americium",
        "lea-242",
        "ni"
      ],
      "energy": 614,
      "heat": 177.0,
      "criticality": 88,
      "depletion": 53,
      "efficiency": 126
    },
    {
      "group": "americium",
      "name": "lea-242",
      "subtype": "_za",
      "label": "LEA-242 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "americium",
        "lea-242",
        "za"
      ],
      "energy": 480,
      "heat": 130.0,
      "criticality": 56,
      "depletion": 70,
      "efficiency": 126
    },
    {
      "group": "berkelium",
      "name": "heb-248",
      "subtype": "",
      "label": "HEB-248",
      "variant": "Base",
      "key": [
        "fuel",
        "berkelium",
        "heb-248",
        ""
      ],
      "energy": 1080,
      "heat": 312.0,
      "criticality": 32,
      "depletion": 92,
      "efficiency": 170
    },
    {
      "group": "berkelium",
      "name": "heb-248",
      "subtype": "_ox",
      "label": "HEB-248 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "berkelium",
        "heb-248",
        "ox"
      ],
      "energy": 1512,
      "heat": 390.0,
      "criticality": 35,
      "depletion": 83,
      "efficiency": 161
    },
    {
      "group": "berkelium",
      "name": "heb-248",
      "subtype": "_ni",
      "label": "HEB-248 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "berkelium",
        "heb-248",
        "ni"
      ],
      "energy": 1728,
      "heat": 585.0,
      "criticality": 43,
      "depletion": 66,
      "efficiency": 159
    },
    {
      "group": "berkelium",
      "name": "heb-248",
      "subtype": "_za",
      "label": "HEB-248 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "berkelium",
        "heb-248",
        "za"
      ],
      "energy": 1350,
      "heat": 429.0,
      "criticality": 28,
      "depletion": 87,
      "efficiency": 159
    },
    {
      "group": "berkelium",
      "name": "leb-248",
      "subtype": "",
      "label": "LEB-248",
      "variant": "Base",
      "key": [
        "fuel",
        "berkelium",
        "leb-248",
        ""
      ],
      "energy": 270,
      "heat": 52.0,
      "criticality": 73,
      "depletion": 108,
      "efficiency": 165
    },
    {
      "group": "berkelium",
      "name": "leb-248",
      "subtype": "_ox",
      "label": "LEB-248 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "berkelium",
        "leb-248",
        "ox"
      ],
      "energy": 378,
      "heat": 65.0,
      "criticality": 80,
      "depletion": 98,
      "efficiency": 157
    },
    {
      "group": "berkelium",
      "name": "leb-248",
      "subtype": "_ni",
      "label": "LEB-248 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "berkelium",
        "leb-248",
        "ni"
      ],
      "energy": 432,
      "heat": 98.0,
      "criticality": 100,
      "depletion": 78,
      "efficiency": 155
    },
    {
      "group": "berkelium",
      "name": "leb-248",
      "subtype": "_za",
      "label": "LEB-248 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "berkelium",
        "leb-248",
        "za"
      ],
      "energy": 337,
      "heat": 72.0,
      "criticality": 64,
      "depletion": 102,
      "efficiency": 155
    },
    {
      "group": "californium",
      "name": "hecf-249",
      "subtype": "",
      "label": "HECF-249",
      "variant": "Base",
      "key": [
        "fuel",
        "californium",
        "hecf-249",
        ""
      ],
      "energy": 1728,
      "heat": 696.0,
      "criticality": 30,
      "depletion": 53,
      "efficiency": 180
    },
    {
      "group": "californium",
      "name": "hecf-249",
      "subtype": "_ox",
      "label": "HECF-249 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "californium",
        "hecf-249",
        "ox"
      ],
      "energy": 2419,
      "heat": 870.0,
      "criticality": 33,
      "depletion": 48,
      "efficiency": 171
    },
    {
      "group": "californium",
      "name": "hecf-249",
      "subtype": "_ni",
      "label": "HECF-249 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "californium",
        "hecf-249",
        "ni"
      ],
      "energy": 2764,
      "heat": 1305.0,
      "criticality": 41,
      "depletion": 38,
      "efficiency": 169
    },
    {
      "group": "californium",
      "name": "hecf-249",
      "subtype": "_za",
      "label": "HECF-249 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "californium",
        "hecf-249",
        "za"
      ],
      "energy": 2160,
      "heat": 957.0,
      "criticality": 26,
      "depletion": 50,
      "efficiency": 169
    },
    {
      "group": "californium",
      "name": "hecf-251",
      "subtype": "",
      "label": "HECF-251",
      "variant": "Base",
      "key": [
        "fuel",
        "californium",
        "hecf-251",
        ""
      ],
      "energy": 1800,
      "heat": 720.0,
      "criticality": 35,
      "depletion": 100,
      "efficiency": 185
    },
    {
      "group": "californium",
      "name": "hecf-251",
      "subtype": "_ox",
      "label": "HECF-251 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "californium",
        "hecf-251",
        "ox"
      ],
      "energy": 2520,
      "heat": 900.0,
      "criticality": 38,
      "depletion": 90,
      "efficiency": 176
    },
    {
      "group": "californium",
      "name": "hecf-251",
      "subtype": "_ni",
      "label": "HECF-251 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "californium",
        "hecf-251",
        "ni"
      ],
      "energy": 2880,
      "heat": 1350.0,
      "criticality": 47,
      "depletion": 72,
      "efficiency": 174
    },
    {
      "group": "californium",
      "name": "hecf-251",
      "subtype": "_za",
      "label": "HECF-251 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "californium",
        "hecf-251",
        "za"
      ],
      "energy": 2250,
      "heat": 990.0,
      "criticality": 30,
      "depletion": 94,
      "efficiency": 174
    },
    {
      "group": "californium",
      "name": "lecf-249",
      "subtype": "",
      "label": "LECF-249",
      "variant": "Base",
      "key": [
        "fuel",
        "californium",
        "lecf-249",
        ""
      ],
      "energy": 432,
      "heat": 116.0,
      "criticality": 60,
      "depletion": 53,
      "efficiency": 175
    },
    {
      "group": "californium",
      "name": "lecf-249",
      "subtype": "_ox",
      "label": "LECF-249 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "californium",
        "lecf-249",
        "ox"
      ],
      "energy": 604,
      "heat": 145.0,
      "criticality": 66,
      "depletion": 48,
      "efficiency": 166
    },
    {
      "group": "californium",
      "name": "lecf-249",
      "subtype": "_ni",
      "label": "LECF-249 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "californium",
        "lecf-249",
        "ni"
      ],
      "energy": 691,
      "heat": 218.0,
      "criticality": 82,
      "depletion": 38,
      "efficiency": 164
    },
    {
      "group": "californium",
      "name": "lecf-249",
      "subtype": "_za",
      "label": "LECF-249 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "californium",
        "lecf-249",
        "za"
      ],
      "energy": 540,
      "heat": 160.0,
      "criticality": 52,
      "depletion": 50,
      "efficiency": 164
    },
    {
      "group": "californium",
      "name": "lecf-251",
      "subtype": "",
      "label": "LECF-251",
      "variant": "Base",
      "key": [
        "fuel",
        "californium",
        "lecf-251",
        ""
      ],
      "energy": 450,
      "heat": 120.0,
      "criticality": 71,
      "depletion": 100,
      "efficiency": 180
    },
    {
      "group": "californium",
      "name": "lecf-251",
      "subtype": "_ox",
      "label": "LECF-251 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "californium",
        "lecf-251",
        "ox"
      ],
      "energy": 630,
      "heat": 150.0,
      "criticality": 78,
      "depletion": 90,
      "efficiency": 171
    },
    {
      "group": "californium",
      "name": "lecf-251",
      "subtype": "_ni",
      "label": "LECF-251 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "californium",
        "lecf-251",
        "ni"
      ],
      "energy": 720,
      "heat": 225.0,
      "criticality": 97,
      "depletion": 72,
      "efficiency": 169
    },
    {
      "group": "californium",
      "name": "lecf-251",
      "subtype": "_za",
      "label": "LECF-251 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "californium",
        "lecf-251",
        "za"
      ],
      "energy": 562,
      "heat": 165.0,
      "criticality": 62,
      "depletion": 94,
      "efficiency": 169
    },
    {
      "group": "curium",
      "name": "hecm-243",
      "subtype": "",
      "label": "HECM-243",
      "variant": "Base",
      "key": [
        "fuel",
        "curium",
        "hecm-243",
        ""
      ],
      "energy": 1680,
      "heat": 672.0,
      "criticality": 33,
      "depletion": 75,
      "efficiency": 150
    },
    {
      "group": "curium",
      "name": "hecm-243",
      "subtype": "_ox",
      "label": "HECM-243 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "curium",
        "hecm-243",
        "ox"
      ],
      "energy": 2352,
      "heat": 840.0,
      "criticality": 36,
      "depletion": 68,
      "efficiency": 142
    },
    {
      "group": "curium",
      "name": "hecm-243",
      "subtype": "_ni",
      "label": "HECM-243 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "curium",
        "hecm-243",
        "ni"
      ],
      "energy": 2688,
      "heat": 1260.0,
      "criticality": 45,
      "depletion": 54,
      "efficiency": 140
    },
    {
      "group": "curium",
      "name": "hecm-243",
      "subtype": "_za",
      "label": "HECM-243 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "curium",
        "hecm-243",
        "za"
      ],
      "energy": 2100,
      "heat": 924.0,
      "criticality": 28,
      "depletion": 71,
      "efficiency": 140
    },
    {
      "group": "curium",
      "name": "hecm-245",
      "subtype": "",
      "label": "HECM-245",
      "variant": "Base",
      "key": [
        "fuel",
        "curium",
        "hecm-245",
        ""
      ],
      "energy": 1296,
      "heat": 408.0,
      "criticality": 37,
      "depletion": 121,
      "efficiency": 155
    },
    {
      "group": "curium",
      "name": "hecm-245",
      "subtype": "_ox",
      "label": "HECM-245 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "curium",
        "hecm-245",
        "ox"
      ],
      "energy": 1814,
      "heat": 510.0,
      "criticality": 40,
      "depletion": 109,
      "efficiency": 147
    },
    {
      "group": "curium",
      "name": "hecm-245",
      "subtype": "_ni",
      "label": "HECM-245 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "curium",
        "hecm-245",
        "ni"
      ],
      "energy": 2073,
      "heat": 765.0,
      "criticality": 50,
      "depletion": 87,
      "efficiency": 145
    },
    {
      "group": "curium",
      "name": "hecm-245",
      "subtype": "_za",
      "label": "HECM-245 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "curium",
        "hecm-245",
        "za"
      ],
      "energy": 1620,
      "heat": 561.0,
      "criticality": 32,
      "depletion": 114,
      "efficiency": 145
    },
    {
      "group": "curium",
      "name": "hecm-247",
      "subtype": "",
      "label": "HECM-247",
      "variant": "Base",
      "key": [
        "fuel",
        "curium",
        "hecm-247",
        ""
      ],
      "energy": 1104,
      "heat": 324.0,
      "criticality": 36,
      "depletion": 108,
      "efficiency": 160
    },
    {
      "group": "curium",
      "name": "hecm-247",
      "subtype": "_ox",
      "label": "HECM-247 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "curium",
        "hecm-247",
        "ox"
      ],
      "energy": 1545,
      "heat": 405.0,
      "criticality": 39,
      "depletion": 98,
      "efficiency": 152
    },
    {
      "group": "curium",
      "name": "hecm-247",
      "subtype": "_ni",
      "label": "HECM-247 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "curium",
        "hecm-247",
        "ni"
      ],
      "energy": 1766,
      "heat": 608.0,
      "criticality": 48,
      "depletion": 78,
      "efficiency": 150
    },
    {
      "group": "curium",
      "name": "hecm-247",
      "subtype": "_za",
      "label": "HECM-247 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "curium",
        "hecm-247",
        "za"
      ],
      "energy": 1380,
      "heat": 446.0,
      "criticality": 31,
      "depletion": 102,
      "efficiency": 150
    },
    {
      "group": "curium",
      "name": "lecm-243",
      "subtype": "",
      "label": "LECM-243",
      "variant": "Base",
      "key": [
        "fuel",
        "curium",
        "lecm-243",
        ""
      ],
      "energy": 420,
      "heat": 112.0,
      "criticality": 66,
      "depletion": 75,
      "efficiency": 145
    },
    {
      "group": "curium",
      "name": "lecm-243",
      "subtype": "_ox",
      "label": "LECM-243 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "curium",
        "lecm-243",
        "ox"
      ],
      "energy": 588,
      "heat": 140.0,
      "criticality": 72,
      "depletion": 68,
      "efficiency": 138
    },
    {
      "group": "curium",
      "name": "lecm-243",
      "subtype": "_ni",
      "label": "LECM-243 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "curium",
        "lecm-243",
        "ni"
      ],
      "energy": 672,
      "heat": 210.0,
      "criticality": 90,
      "depletion": 54,
      "efficiency": 136
    },
    {
      "group": "curium",
      "name": "lecm-243",
      "subtype": "_za",
      "label": "LECM-243 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "curium",
        "lecm-243",
        "za"
      ],
      "energy": 525,
      "heat": 154.0,
      "criticality": 57,
      "depletion": 71,
      "efficiency": 136
    },
    {
      "group": "curium",
      "name": "lecm-245",
      "subtype": "",
      "label": "LECM-245",
      "variant": "Base",
      "key": [
        "fuel",
        "curium",
        "lecm-245",
        ""
      ],
      "energy": 324,
      "heat": 68.0,
      "criticality": 75,
      "depletion": 121,
      "efficiency": 150
    },
    {
      "group": "curium",
      "name": "lecm-245",
      "subtype": "_ox",
      "label": "LECM-245 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "curium",
        "lecm-245",
        "ox"
      ],
      "energy": 453,
      "heat": 85.0,
      "criticality": 82,
      "depletion": 109,
      "efficiency": 142
    },
    {
      "group": "curium",
      "name": "lecm-245",
      "subtype": "_ni",
      "label": "LECM-245 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "curium",
        "lecm-245",
        "ni"
      ],
      "energy": 518,
      "heat": 128.0,
      "criticality": 102,
      "depletion": 87,
      "efficiency": 140
    },
    {
      "group": "curium",
      "name": "lecm-245",
      "subtype": "_za",
      "label": "LECM-245 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "curium",
        "lecm-245",
        "za"
      ],
      "energy": 405,
      "heat": 94.0,
      "criticality": 65,
      "depletion": 114,
      "efficiency": 140
    },
    {
      "group": "curium",
      "name": "lecm-247",
      "subtype": "",
      "label": "LECM-247",
      "variant": "Base",
      "key": [
        "fuel",
        "curium",
        "lecm-247",
        ""
      ],
      "energy": 276,
      "heat": 54.0,
      "criticality": 72,
      "depletion": 108,
      "efficiency": 155
    },
    {
      "group": "curium",
      "name": "lecm-247",
      "subtype": "_ox",
      "label": "LECM-247 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "curium",
        "lecm-247",
        "ox"
      ],
      "energy": 386,
      "heat": 67.5,
      "criticality": 79,
      "depletion": 98,
      "efficiency": 147
    },
    {
      "group": "curium",
      "name": "lecm-247",
      "subtype": "_ni",
      "label": "LECM-247 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "curium",
        "lecm-247",
        "ni"
      ],
      "energy": 441,
      "heat": 102.0,
      "criticality": 98,
      "depletion": 78,
      "efficiency": 145
    },
    {
      "group": "curium",
      "name": "lecm-247",
      "subtype": "_za",
      "label": "LECM-247 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "curium",
        "lecm-247",
        "za"
      ],
      "energy": 345,
      "heat": 75.0,
      "criticality": 63,
      "depletion": 102,
      "efficiency": 145
    },
    {
      "group": "mixed",
      "name": "mix-239",
      "subtype": "",
      "label": "MIX-239",
      "variant": "Base",
      "key": [
        "fuel",
        "mixed",
        "mix-239",
        ""
      ],
      "energy": 310,
      "heat": 57.5,
      "criticality": 94,
      "depletion": 218,
      "efficiency": 105
    },
    {
      "group": "mixed",
      "name": "mix-239",
      "subtype": "_ox",
      "label": "MIX-239 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "mixed",
        "mix-239",
        "ox"
      ],
      "energy": 434,
      "heat": 71.875,
      "criticality": 103,
      "depletion": 198,
      "efficiency": 100
    },
    {
      "group": "mixed",
      "name": "mix-239",
      "subtype": "_ni",
      "label": "MIX-239 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "mixed",
        "mix-239",
        "ni"
      ],
      "energy": 496,
      "heat": 108.0,
      "criticality": 128,
      "depletion": 158,
      "efficiency": 99
    },
    {
      "group": "mixed",
      "name": "mix-239",
      "subtype": "_za",
      "label": "MIX-239 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "mixed",
        "mix-239",
        "za"
      ],
      "energy": 387,
      "heat": 80.0,
      "criticality": 82,
      "depletion": 207,
      "efficiency": 99
    },
    {
      "group": "mixed",
      "name": "mix-241",
      "subtype": "",
      "label": "MIX-241",
      "variant": "Base",
      "key": [
        "fuel",
        "mixed",
        "mix-241",
        ""
      ],
      "energy": 468,
      "heat": 97.5,
      "criticality": 80,
      "depletion": 151,
      "efficiency": 115
    },
    {
      "group": "mixed",
      "name": "mix-241",
      "subtype": "_ox",
      "label": "MIX-241 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "mixed",
        "mix-241",
        "ox"
      ],
      "energy": 655,
      "heat": 121.875,
      "criticality": 88,
      "depletion": 137,
      "efficiency": 109
    },
    {
      "group": "mixed",
      "name": "mix-241",
      "subtype": "_ni",
      "label": "MIX-241 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "mixed",
        "mix-241",
        "ni"
      ],
      "energy": 748,
      "heat": 183.0,
      "criticality": 110,
      "depletion": 109,
      "efficiency": 107
    },
    {
      "group": "mixed",
      "name": "mix-241",
      "subtype": "_za",
      "label": "MIX-241 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "mixed",
        "mix-241",
        "za"
      ],
      "energy": 585,
      "heat": 135.0,
      "criticality": 70,
      "depletion": 143,
      "efficiency": 107
    },
    {
      "group": "neptunium",
      "name": "hen-236",
      "subtype": "",
      "label": "HEN-236",
      "variant": "Base",
      "key": [
        "fuel",
        "neptunium",
        "hen-236",
        ""
      ],
      "energy": 720,
      "heat": 216.0,
      "criticality": 35,
      "depletion": 99,
      "efficiency": 115
    },
    {
      "group": "neptunium",
      "name": "hen-236",
      "subtype": "_ox",
      "label": "HEN-236 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "neptunium",
        "hen-236",
        "ox"
      ],
      "energy": 1007,
      "heat": 270.0,
      "criticality": 38,
      "depletion": 89,
      "efficiency": 109
    },
    {
      "group": "neptunium",
      "name": "hen-236",
      "subtype": "_ni",
      "label": "HEN-236 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "neptunium",
        "hen-236",
        "ni"
      ],
      "energy": 1152,
      "heat": 405.0,
      "criticality": 47,
      "depletion": 71,
      "efficiency": 107
    },
    {
      "group": "neptunium",
      "name": "hen-236",
      "subtype": "_za",
      "label": "HEN-236 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "neptunium",
        "hen-236",
        "za"
      ],
      "energy": 900,
      "heat": 297.0,
      "criticality": 30,
      "depletion": 93,
      "efficiency": 107
    },
    {
      "group": "neptunium",
      "name": "len-236",
      "subtype": "",
      "label": "LEN-236",
      "variant": "Base",
      "key": [
        "fuel",
        "neptunium",
        "len-236",
        ""
      ],
      "energy": 180,
      "heat": 36.0,
      "criticality": 70,
      "depletion": 99,
      "efficiency": 110
    },
    {
      "group": "neptunium",
      "name": "len-236",
      "subtype": "_ox",
      "label": "LEN-236 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "neptunium",
        "len-236",
        "ox"
      ],
      "energy": 251,
      "heat": 45.0,
      "criticality": 77,
      "depletion": 89,
      "efficiency": 104
    },
    {
      "group": "neptunium",
      "name": "len-236",
      "subtype": "_ni",
      "label": "LEN-236 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "neptunium",
        "len-236",
        "ni"
      ],
      "energy": 288,
      "heat": 68.0,
      "criticality": 96,
      "depletion": 71,
      "efficiency": 102
    },
    {
      "group": "neptunium",
      "name": "len-236",
      "subtype": "_za",
      "label": "LEN-236 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "neptunium",
        "len-236",
        "za"
      ],
      "energy": 225,
      "heat": 50.0,
      "criticality": 61,
      "depletion": 93,
      "efficiency": 102
    },
    {
      "group": "plutonium",
      "name": "hep-239",
      "subtype": "",
      "label": "HEP-239",
      "variant": "Base",
      "key": [
        "fuel",
        "plutonium",
        "hep-239",
        ""
      ],
      "energy": 840,
      "heat": 240.0,
      "criticality": 49,
      "depletion": 229,
      "efficiency": 145
    },
    {
      "group": "plutonium",
      "name": "hep-239",
      "subtype": "_ox",
      "label": "HEP-239 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "plutonium",
        "hep-239",
        "ox"
      ],
      "energy": 1176,
      "heat": 300.0,
      "criticality": 53,
      "depletion": 208,
      "efficiency": 138
    },
    {
      "group": "plutonium",
      "name": "hep-239",
      "subtype": "_ni",
      "label": "HEP-239 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "plutonium",
        "hep-239",
        "ni"
      ],
      "energy": 1344,
      "heat": 450.0,
      "criticality": 66,
      "depletion": 166,
      "efficiency": 136
    },
    {
      "group": "plutonium",
      "name": "hep-239",
      "subtype": "_za",
      "label": "HEP-239 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "plutonium",
        "hep-239",
        "za"
      ],
      "energy": 1050,
      "heat": 330.0,
      "criticality": 42,
      "depletion": 218,
      "efficiency": 136
    },
    {
      "group": "plutonium",
      "name": "hep-241",
      "subtype": "",
      "label": "HEP-241",
      "variant": "Base",
      "key": [
        "fuel",
        "plutonium",
        "hep-241",
        ""
      ],
      "energy": 1320,
      "heat": 420.0,
      "criticality": 42,
      "depletion": 158,
      "efficiency": 130
    },
    {
      "group": "plutonium",
      "name": "hep-241",
      "subtype": "_ox",
      "label": "HEP-241 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "plutonium",
        "hep-241",
        "ox"
      ],
      "energy": 1847,
      "heat": 525.0,
      "criticality": 46,
      "depletion": 143,
      "efficiency": 123
    },
    {
      "group": "plutonium",
      "name": "hep-241",
      "subtype": "_ni",
      "label": "HEP-241 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "plutonium",
        "hep-241",
        "ni"
      ],
      "energy": 2112,
      "heat": 788.0,
      "criticality": 57,
      "depletion": 114,
      "efficiency": 121
    },
    {
      "group": "plutonium",
      "name": "hep-241",
      "subtype": "_za",
      "label": "HEP-241 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "plutonium",
        "hep-241",
        "za"
      ],
      "energy": 1650,
      "heat": 578.0,
      "criticality": 36,
      "depletion": 150,
      "efficiency": 121
    },
    {
      "group": "plutonium",
      "name": "lep-239",
      "subtype": "",
      "label": "LEP-239",
      "variant": "Base",
      "key": [
        "fuel",
        "plutonium",
        "lep-239",
        ""
      ],
      "energy": 210,
      "heat": 40.0,
      "criticality": 99,
      "depletion": 229,
      "efficiency": 150
    },
    {
      "group": "plutonium",
      "name": "lep-239",
      "subtype": "_ox",
      "label": "LEP-239 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "plutonium",
        "lep-239",
        "ox"
      ],
      "energy": 294,
      "heat": 50.0,
      "criticality": 108,
      "depletion": 208,
      "efficiency": 142
    },
    {
      "group": "plutonium",
      "name": "lep-239",
      "subtype": "_ni",
      "label": "LEP-239 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "plutonium",
        "lep-239",
        "ni"
      ],
      "energy": 336,
      "heat": 75.0,
      "criticality": 135,
      "depletion": 166,
      "efficiency": 140
    },
    {
      "group": "plutonium",
      "name": "lep-239",
      "subtype": "_za",
      "label": "LEP-239 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "plutonium",
        "lep-239",
        "za"
      ],
      "energy": 262,
      "heat": 55.0,
      "criticality": 86,
      "depletion": 218,
      "efficiency": 140
    },
    {
      "group": "plutonium",
      "name": "lep-241",
      "subtype": "",
      "label": "LEP-241",
      "variant": "Base",
      "key": [
        "fuel",
        "plutonium",
        "lep-241",
        ""
      ],
      "energy": 330,
      "heat": 70.0,
      "criticality": 84,
      "depletion": 158,
      "efficiency": 125
    },
    {
      "group": "plutonium",
      "name": "lep-241",
      "subtype": "_ox",
      "label": "LEP-241 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "plutonium",
        "lep-241",
        "ox"
      ],
      "energy": 461,
      "heat": 87.5,
      "criticality": 92,
      "depletion": 143,
      "efficiency": 119
    },
    {
      "group": "plutonium",
      "name": "lep-241",
      "subtype": "_ni",
      "label": "LEP-241 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "plutonium",
        "lep-241",
        "ni"
      ],
      "energy": 528,
      "heat": 132.0,
      "criticality": 115,
      "depletion": 114,
      "efficiency": 117
    },
    {
      "group": "plutonium",
      "name": "lep-241",
      "subtype": "_za",
      "label": "LEP-241 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "plutonium",
        "lep-241",
        "za"
      ],
      "energy": 412,
      "heat": 97.0,
      "criticality": 73,
      "depletion": 150,
      "efficiency": 117
    },
    {
      "group": "thorium",
      "name": "tbu",
      "subtype": "",
      "label": "TBU",
      "variant": "Base",
      "key": [
        "fuel",
        "thorium",
        "tbu",
        ""
      ],
      "energy": 120,
      "heat": 18.0,
      "criticality": 234,
      "depletion": 720,
      "efficiency": 125
    },
    {
      "group": "thorium",
      "name": "tbu",
      "subtype": "_ox",
      "label": "TBU Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "thorium",
        "tbu",
        "ox"
      ],
      "energy": 168,
      "heat": 22.5,
      "criticality": 257,
      "depletion": 654,
      "efficiency": 119
    },
    {
      "group": "thorium",
      "name": "tbu",
      "subtype": "_ni",
      "label": "TBU Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "thorium",
        "tbu",
        "ni"
      ],
      "energy": 192,
      "heat": 34.0,
      "criticality": 321,
      "depletion": 523,
      "efficiency": 117
    },
    {
      "group": "thorium",
      "name": "tbu",
      "subtype": "_za",
      "label": "TBU Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "thorium",
        "tbu",
        "za"
      ],
      "energy": 150,
      "heat": 25.0,
      "criticality": 205,
      "depletion": 686,
      "efficiency": 117
    },
    {
      "group": "uranium",
      "name": "heu-233",
      "subtype": "",
      "label": "HEU-233",
      "variant": "Base",
      "key": [
        "fuel",
        "uranium",
        "heu-233",
        ""
      ],
      "energy": 1152,
      "heat": 360.0,
      "criticality": 39,
      "depletion": 133,
      "efficiency": 115
    },
    {
      "group": "uranium",
      "name": "heu-233",
      "subtype": "_ox",
      "label": "HEU-233 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "uranium",
        "heu-233",
        "ox"
      ],
      "energy": 1612,
      "heat": 450.0,
      "criticality": 42,
      "depletion": 120,
      "efficiency": 109
    },
    {
      "group": "uranium",
      "name": "heu-233",
      "subtype": "_ni",
      "label": "HEU-233 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "uranium",
        "heu-233",
        "ni"
      ],
      "energy": 1843,
      "heat": 675.0,
      "criticality": 52,
      "depletion": 96,
      "efficiency": 107
    },
    {
      "group": "uranium",
      "name": "heu-233",
      "subtype": "_za",
      "label": "HEU-233 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "uranium",
        "heu-233",
        "za"
      ],
      "energy": 1440,
      "heat": 495.0,
      "criticality": 33,
      "depletion": 126,
      "efficiency": 107
    },
    {
      "group": "uranium",
      "name": "heu-235",
      "subtype": "",
      "label": "HEU-235",
      "variant": "Base",
      "key": [
        "fuel",
        "uranium",
        "heu-235",
        ""
      ],
      "energy": 960,
      "heat": 300.0,
      "criticality": 51,
      "depletion": 240,
      "efficiency": 105
    },
    {
      "group": "uranium",
      "name": "heu-235",
      "subtype": "_ox",
      "label": "HEU-235 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "uranium",
        "heu-235",
        "ox"
      ],
      "energy": 1344,
      "heat": 375.0,
      "criticality": 56,
      "depletion": 218,
      "efficiency": 100
    },
    {
      "group": "uranium",
      "name": "heu-235",
      "subtype": "_ni",
      "label": "HEU-235 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "uranium",
        "heu-235",
        "ni"
      ],
      "energy": 1536,
      "heat": 563.0,
      "criticality": 70,
      "depletion": 174,
      "efficiency": 99
    },
    {
      "group": "uranium",
      "name": "heu-235",
      "subtype": "_za",
      "label": "HEU-235 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "uranium",
        "heu-235",
        "za"
      ],
      "energy": 1200,
      "heat": 413.0,
      "criticality": 44,
      "depletion": 228,
      "efficiency": 99
    },
    {
      "group": "uranium",
      "name": "leu-233",
      "subtype": "",
      "label": "LEU-233",
      "variant": "Base",
      "key": [
        "fuel",
        "uranium",
        "leu-233",
        ""
      ],
      "energy": 288,
      "heat": 60.0,
      "criticality": 78,
      "depletion": 133,
      "efficiency": 110
    },
    {
      "group": "uranium",
      "name": "leu-233",
      "subtype": "_ox",
      "label": "LEU-233 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "uranium",
        "leu-233",
        "ox"
      ],
      "energy": 403,
      "heat": 75.0,
      "criticality": 85,
      "depletion": 120,
      "efficiency": 104
    },
    {
      "group": "uranium",
      "name": "leu-233",
      "subtype": "_ni",
      "label": "LEU-233 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "uranium",
        "leu-233",
        "ni"
      ],
      "energy": 460,
      "heat": 113.0,
      "criticality": 106,
      "depletion": 96,
      "efficiency": 102
    },
    {
      "group": "uranium",
      "name": "leu-233",
      "subtype": "_za",
      "label": "LEU-233 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "uranium",
        "leu-233",
        "za"
      ],
      "energy": 360,
      "heat": 83.0,
      "criticality": 68,
      "depletion": 126,
      "efficiency": 102
    },
    {
      "group": "uranium",
      "name": "leu-235",
      "subtype": "",
      "label": "LEU-235",
      "variant": "Base",
      "key": [
        "fuel",
        "uranium",
        "leu-235",
        ""
      ],
      "energy": 240,
      "heat": 50.0,
      "criticality": 102,
      "depletion": 240,
      "efficiency": 100
    },
    {
      "group": "uranium",
      "name": "leu-235",
      "subtype": "_ox",
      "label": "LEU-235 Oxide",
      "variant": "Oxide",
      "key": [
        "fuel",
        "uranium",
        "leu-235",
        "ox"
      ],
      "energy": 336,
      "heat": 62.5,
      "criticality": 112,
      "depletion": 218,
      "efficiency": 95
    },
    {
      "group": "uranium",
      "name": "leu-235",
      "subtype": "_ni",
      "label": "LEU-235 Nitride",
      "variant": "Nitride",
      "key": [
        "fuel",
        "uranium",
        "leu-235",
        "ni"
      ],
      "energy": 384,
      "heat": 94.0,
      "criticality": 140,
      "depletion": 174,
      "efficiency": 94
    },
    {
      "group": "uranium",
      "name": "leu-235",
      "subtype": "_za",
      "label": "LEU-235 Zirconium Alloy",
      "variant": "Zirconium Alloy",
      "key": [
        "fuel",
        "uranium",
        "leu-235",
        "za"
      ],
      "energy": 300,
      "heat": 69.0,
      "criticality": 89,
      "depletion": 228,
      "efficiency": 94
    },
    {
      "group": "xenorium",
      "name": "xen-298",
      "subtype": "",
      "label": "XEN-298",
      "variant": "Base",
      "key": [
        "fuel",
        "xenorium",
        "xen-298",
        ""
      ],
      "energy": 4536,
      "heat": 768.0,
      "criticality": 32,
      "depletion": 92,
      "efficiency": 140
    }
  ]
};
if (typeof module !== "undefined" && module.exports) module.exports = root.NEOTERIC_CONFIG;
})(typeof self !== "undefined" ? self : globalThis);
