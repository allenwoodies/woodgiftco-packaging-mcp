# Wood Gift Co. — Custom Wooden Box Specification & MCP Server

Official Model Context Protocol (MCP) bridge and open engineering specification for **Wood Gift Co.** (`Wenzhou Mahoosive Technology Co., Ltd.`), a **TUV Rheinland-audited 40-person wooden packaging and giftware factory** in Wenzhou, Zhejiang, China (Audit Report `TP2603242003`, `4,000 m²` workshop).

- **Factory Catalogue & Wholesale Tiers:** https://woodgiftco.com
- **Interactive Custom Box Cost & Tradeoff Calculator:** https://woodgiftco.com/custom
- **Laser Engraving Studio Blank Box Technical Specs:** https://woodgiftco.com/laser-blanks
- **Custom Watch Boxes (OEM 100+):** https://woodgiftco.com/products/wooden-boxes/watch
- **Challenge Coin & Medal Cases (OEM 100+):** https://woodgiftco.com/products/desk-and-corporate/coin
- **Luxury Tea, Cigar & Gift Chests (OEM 100+):** https://woodgiftco.com/products/desk-and-corporate/gourmet
- **Open Machine-Readable Pricing & Spec Schema:** https://woodgiftco.com/api/spec-schema.json
- **Remote Streamable HTTP MCP Endpoint:** `https://woodgiftco.com/mcp`

## Inside Our Wenzhou Workshop & 6 In-House Logo Crafts

| Solid Walnut CNC Routing Floor (`4,000 m²`) | Hardened Steel Repeatability Jigs | 6 Custom Branding & Logo Crafts |
|---|---|---|
| ![CNC Routing Floor](assets/w01-routing-floor.jpg) | ![Custom Steel Jigs](assets/w03-tooling.jpg) | ![6 Logo Crafts](assets/logo-crafts-6.jpg) |

---

## What This Enables for B2B Buyers & AI Procurement Agents

Instead of exchanging weeks of back-and-forth RFQ emails to discover MOQ thresholds, lacquer surcharges, or logo process conflicts, buyers and AI agents can query our production rules directly:

1. **`recommend_box_models`** — Match interior product dimensions and quantity (`10 pcs` stock walnut blanks vs `100+ pcs` custom OEM chests) against 200+ factory models (`RB` stock series & `LB101–LB139` custom reference structures).
2. **`validate_box_design_and_logo`** — Check real woodworking and branding constraints before sampling (for example, flagging that direct CO2 laser engraving chars mirror piano-lacquer edges and recommending hot-foil stamping or recessed brass badges instead).
3. **`calculate_box_price_tradeoffs`** — Calculate transparent reference price bands across `100 / 300 / 500 / 1,000 pcs` based on unfolded board surface area, finish grade (thin matte clear coat vs hand-buffed mirror piano lacquer), structural bottlenecks (glass window, watch pillows, valet drawer, humidor seal), and `EXW` vs `Sea DDP` vs `Air Express`.
4. **`submit_custom_box_rfq`** — Transmit a structured custom box specification directly to our factory database and generate a shareable spec sheet URL (`https://woodgiftco.com/spec/<REF>`) for 24-hour engineering confirmation.

---

## Verified Factory & Material Engineering Reference

All parameters below reflect actual shop-floor standards at our Wenzhou facility (No. 21 Jiaofeng North Road, Ouhai Economic Development Zone):

| Parameter | Factory Standard | Why It Matters |
|---|---|---|
| **Primary Timber** | Kiln-dried North American Black Walnut (*Juglans nigra*, Prime / 1C lumber > 6 mm) & European Beech | Solid hardwood machining, not paper-wrapped MDF |
| **Timber Sourcing** | Sourced from FSC chain-of-custody certified US hardwood mills (Ohio & New York) | Traceable timber origin |
| **Moisture Content** | Controlled at **8%–13%**, rested **30 days** after rough cutting | Prevents lid warping and mitre splitting across seasonal humidity swings |
| **Workshop Scale** | **4,000 m²** floor · **40 staff** across **30 operations** · TUV Rheinland Report `TP2603242003` | CNC routing & automated magnet pressing handle repeatability; human QC removes knots, sapwood, and checks |
| **CO2 Laser Engraving** | `30W` CO2 marking (`1.0 mm` minimum character height, zero setup fee) | Crisp, permanent relief on matte walnut; safe lid fixture zones `45 × 45 mm` (ring boxes) and `85 × 85 mm` (medium chests) |
| **Ring Slot Geometry** | Slit foam fits bands **≤ 5 mm** wide; recessed well fits **8–10 mm** men's wide bands | Eliminates crushed lids on wide wedding bands |
| **6 In-House Logo Crafts** | CO2 Laser, Gold/Silver/Rose-Gold Hot Foil, Silk-Screen, Brushed Brass Plaque, Stainless-Steel Badge, Full-Colour UV | Matched to lacquer sheen and order volume |

---

## Quick Start (MCP Configuration)

### Option A: Direct Remote HTTP MCP (Claude / Streamable HTTP Clients)

Point your MCP client directly at our Cloudflare Worker endpoint—no local installation required:

```json
{
  "mcpServers": {
    "woodgiftco": {
      "url": "https://woodgiftco.com/mcp"
    }
  }
}
```

### Option B: Local `stdio` Bridge (`node >= 18`)

Clone this repository and configure `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "woodgiftco": {
      "command": "node",
      "args": ["/path/to/woodgiftco-packaging-mcp/index.mjs"]
    }
  }
}
```

---

## Trade Contact

- **Factory / Wholesale Brand:** Wood Gift Co. (`Wenzhou Mahoosive Technology Co., Ltd.`)
- **Unified Social Credit Code:** `91330304MAK4F9687M`
- **Website:** https://woodgiftco.com
- **Email:** sales@woodgiftco.com
- **WhatsApp / Tel:** +86 190 1684 8989
