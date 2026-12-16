<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hayari — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hayari-v1`
- **Display Name**: Hayari Trend Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hayariTrendObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hayariTrendObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HayariWork` (PK: `entityId`) — A creative or scholarly work (anime, film, manga, game, scientific paper, etc.) observed in public attention.
- `HayariCountry` (PK: `entityId`) — A country observed in the observatory, identified by ISO 3166-1 alpha-2 code.
- `HayariKindDefinition` (PK: `entityId`) — A classification of work types derived from Wikidata P31, used to categorize observed works.
- `HayariPersonRole` (PK: `entityId`) — A professional role of a person associated with a work, derived from Wikidata P106.
- `HayariAttentionEvent` (PK: `entityId`) — An observed attention signal — a country's public attention directed at a specific work at a point in time.
- `HayariRegionDefinition` (PK: `entityId`) — A UN M49 region or sub-region definition used to group countries geographically.
