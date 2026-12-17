<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-cofog-06.3 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-06-v1`
- **Display Name**: COFOG-06.3 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `cofog063ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cofog063ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 10 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Cofog063SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (COFOG-06.3).
- `Cofog063ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `Cofog063CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting COFOG-06.3 concepts to external registries.
- `Cofog063Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for COFOG-06.3.
