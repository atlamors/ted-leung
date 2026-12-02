# Insurer logo sources

Reviewed November 23, 2026. The user requested higher-quality replacement
artwork and a black-and-white presentation for the nine insurer logos.
Attachment order and accessible company identities are retained.

| Company | Prepared asset | Source and preparation |
| --- | --- | --- |
| Optimum West | `optimum.svg` | Exact inline Optimum General Insurance SVG from the [official British Columbia site](https://www.optimum-general.com/en/british-columbia). |
| Peace Hills Insurance | `peace-hills-hq.png` | Embedded 450px artwork and its transparency mask from page 1 of the [official payment brochure](https://peacehillsinsurance.com/media/1093/payment-plans-1.pdf). Cropped to the logo without the separate slogan. Native pixels retained; no upscaling or tracing. |
| Wawanesa Insurance | `wawanesa.svg` | [Official vector wordmark](https://www.wawanesa.com/resources/img/Wawanesa_Insurance_blue.svg?language_id=1), referenced by the Canadian site's organization metadata. |
| Aviva | `aviva.svg` | [Official vector wordmark](https://www.aviva.ca/content/dam/aviva-system-assets/aviva-public/images/aviva-logo-new.svg), used on Aviva Canada's website. |
| Family Insurance | `family.svg` | [Official vector artwork](https://www.familyins.com/content/dam/definity-aem-familyins/FamilyLogo_215x125%201.svg), used on Family Insurance's website. |
| Gore Mutual | `gore-mutual.svg` | Logo paths, clipping paths, masks and gradients extracted from the last page of the [official 2025 sustainability report](https://www.goremutual.ca/wp-content/uploads/2025-Sustainability-Report.pdf). The reversed white artwork is inverted for a light surface. Geometry and gradient details are preserved; report content is excluded. |
| Intact | `intact.svg` | [Official newsroom vector logo](https://newsroom.intactfc.com/images/logo-intact-colors.svg). |
| Economical Insurance | `economical.svg` | The standalone Economical wordmark group from the [official transition lockup](https://www.definityinsurance.ca/content/dam/definity-aem-insurance/en/ECOCOM/media/EcoComMedia/logos/economical_is_becoming_definity_insurance_EN_logo_lockup_150x25_px.svg). Exact original paths retained; transition wording and the Definity mark are excluded. |
| ICBC Autoplan | `icbc-autoplan.svg` | [Official Autoplan vector artwork](https://images.ctfassets.net/nnc41duedoho/583wK9LWKfyVANIKggblfs/cb3592a795562bc460434d205818191a/icbc-autoplan-trademark.svg), published on [ICBC's trademark page](https://icbc.com/about-icbc/ICBC-trademarks). |

The eight SVGs retain source geometry. No logos were guessed, traced, or
generated. All nine images are displayed with a CSS grayscale filter and 80%
opacity on transparent, borderless surfaces (updated November 26, 2026),
including on hover, preserving white lettering and tonal details. The G7 artwork retains
its original colour treatment; its transparent source is recorded below. No dependencies or external image
requests were added. The December 1 update below adds insurer
links at the user's request.

Gore's SVG retains the report's embedded PNG gradient masks for the circular
letter O; its lettering remains vector. Peace Hills is a 450px raster source,
roughly twice the previous prepared artwork's width, and is not described as a
vector or artificially upscaled. Both checkerboard backgrounds are eliminated.

SVGs were inspected for external references and executable content. The only
public files are prepared logos. Downloaded pages/PDFs, extraction utilities,
review captures, and the superseded email assets remain in ignored `.local/`.

## Group 7 transparent artwork - December 1, 2026

Replaced the supplied JPEG with the transparent [300 × 107 PNG from Group 7's
official website](https://www.group7insurance.ca/wp-content/uploads/2023/04/1-300x107.png),
stored unmodified as `group-7.png`. Its colours, proportions, and alpha channel
are preserved. The homepage displays it at 48 px wide within the company-name
link, replacing the separate 144 px logo row. About and footer retain their
existing logo sizes and use the same transparent asset. These small PNGs are
served directly without format conversion.

## Deferred identity review

Economical's website now redirects to Definity and presents an "is becoming"
lockup. This update retains the Economical identity Ted supplied. A future
change to the insurer list or company names requires a separate content review.

## Insurer links - December 1, 2026

All nine logos now link to their official company sites in new tabs using
`target="_blank"` and `rel="noopener noreferrer"`. Link names and tooltips
announce the new tab. The entire existing tile area is clickable, with a subtle
hover border and the site's keyboard-focus outline. Transparent backgrounds,
grayscale artwork, 80% opacity, order and responsive spacing are retained.

| Logo | Destination |
| --- | --- |
| Optimum West | https://www.optimum-general.com/en/british-columbia |
| Peace Hills | https://www.peacehillsinsurance.com/ |
| Wawanesa | https://www.wawanesa.com/canada/ |
| Aviva | https://www.aviva.ca/en/ |
| Family Insurance | https://www.familyins.com/ |
| Gore Mutual | https://www.goremutual.ca/ |
| Intact | https://www.intact.ca/en/personal-insurance |
| Economical | https://www.economical.com/en/ (official redirect to Definity) |
| ICBC Autoplan | https://www.icbc.com/insurance |

Destinations were checked against official sites. Intact's site content was
verified with web browsing; it rejects direct automated requests from the local
HTTP client. The other eight destinations returned HTTP 200 after redirects.
