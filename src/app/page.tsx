import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { PlantCard } from "@/components/plant-card";
import { SearchForm } from "@/components/search-form";
import { StudyCard } from "@/components/study-card";
import { getHomeData, getPlantBySlug } from "@/lib/catalog";
import { EvidenceBadge } from "@/components/evidence-badge";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { plants, studies, stats, regions } = await getHomeData();
  const featuredPlants = plants.slice(0, 3);
  const latestStudies = studies.slice(0, 3);
  const examplePlant = await getPlantBySlug("nauclea-latifolia");
  const exampleClaim = examplePlant?.claims[0] ?? null;
  const exampleStudy = exampleClaim?.sources[0] ?? null;

  return (
    <main>
      <section className="home-hero">
        <div className="home-hero-inner wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> Pharmacopée végétale · base documentaire</p>
            <h1>Les plantes.<br /><em>Les preuves.</em><br />Le contexte.</h1>
            <p className="hero-intro">
              Explorer la pharmacopée végétale ouest-africaine à travers des usages rapportés,
              des études publiées et leurs limites — sans transformer l’information en prescription.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/plantes">Explorer les plantes <Icon name="arrow" size={16} /></Link>
              <Link className="button button-ghost" href="/preuves/methodologie">Notre méthode</Link>
            </div>
          </div>
          <div className="hero-art">
            <span className="hero-art-note">Illustration éditoriale · non botanique</span>
            <div className="hero-art-image">
              <Image src="/images/hero-herbier.jpg" alt="Composition éditoriale de feuilles et de spécimens végétaux sur papier d’herbier" width={900} height={600} priority />
              <div className="hero-art-caption">
                <div><small>Une base de recherche ouverte</small><strong>De la tradition aux données publiées</strong></div>
                <span className="hero-art-number">01 / 05</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-bottom" aria-label="Recherche rapide et contenu du corpus">
        <div className="hero-bottom-inner wrap">
          <div>
            <span className="hero-bottom-label">Commencer une exploration</span>
            <SearchForm placeholder="Ex. Nauclea, Plasmodium, limonoïde…" />
          </div>
          <div className="hero-stats" aria-label="Contenu actuel de la base">
            <div className="hero-stat"><strong>{stats.plants}</strong><span>Espèces</span></div>
            <div className="hero-stat"><strong>{stats.studies}</strong><span>Études sourcées</span></div>
            <div className="hero-stat"><strong>{stats.claims}</strong><span>Affirmations</span></div>
          </div>
        </div>
      </section>

      <div className="trust-strip" aria-label="Nos engagements">
        <div className="wrap trust-strip-inner">
          <span className="trust-item"><Icon name="book" size={15} /> Sources DOI &amp; PubMed</span>
          <span className="trust-item"><Icon name="flask" size={15} /> Niveaux de preuve explicites</span>
          <span className="trust-item"><Icon name="shield" size={15} /> Aucune prescription, aucun diagnostic</span>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Le catalogue · {plants.length} espèces documentées</p>
              <h2>Un herbier relié aux sources.</h2>
            </div>
            <Link className="text-link" href="/plantes">Voir toutes les plantes <Icon name="arrow" size={16} /></Link>
          </div>
          {featuredPlants.length > 0 ? (
            <div className="plant-grid">
              {featuredPlants.map((plant, index) => <PlantCard key={plant.id} plant={plant} index={index} />)}
            </div>
          ) : (
            <div className="empty-note">Le catalogue se prépare. Les premières fiches sourcées apparaîtront ici.</div>
          )}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Couverture géographique</p>
              <h2>Une région,<br />un corpus documenté.</h2>
            </div>
            <p>L’herbier recense des plantes étudiées ou rapportées dans les publications et enquêtes citées. Le nombre d’espèces documentées par zone évolue à chaque intégration vérifiée.</p>
          </div>
          <div className="region-grid">
            {regions.map((region) => (
              <div className="region-card" key={region.name}>
                <span className="region-name">{region.name}</span>
                <span className="region-count">{region.plantCount} espèce{region.plantCount > 1 ? "s" : ""}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 22 }}><Link className="text-link" href="/plantes">Explorer les plantes par zone <Icon name="arrow" size={15} /></Link></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Pour qui ?</p>
              <h2>Une plateforme,<br />trois façons d’explorer.</h2>
            </div>
            <p>Que vous cherchiez une référence, un contexte ou une première approche, chaque parcours reste relié aux mêmes sources vérifiées.</p>
          </div>
          <div className="audience-grid">
            <article className="audience-card">
              <span className="audience-icon"><Icon name="book" size={20} /></span>
              <h3>Chercheurs &amp; étudiants</h3>
              <p>Remonter d’une plante à ses études, comparer les modèles expérimentaux et retrouver chaque DOI en un clic.</p>
              <Link className="text-link" href="/publications">Parcourir la bibliographie <Icon name="arrow" size={15} /></Link>
            </article>
            <article className="audience-card">
              <span className="audience-icon"><Icon name="flask" size={20} /></span>
              <h3>Professionnels de santé</h3>
              <p>Comprendre ce que les données montrent — et ce qu’elles ne montrent pas — avant toute discussion avec un patient.</p>
              <Link className="text-link" href="/preuves/methodologie">Lire la méthodologie <Icon name="arrow" size={15} /></Link>
            </article>
            <article className="audience-card">
              <span className="audience-icon"><Icon name="leaf" size={20} /></span>
              <h3>Public curieux</h3>
              <p>Découvrir les usages rapportés dans les communautés, sans les confondre avec une preuve d’efficacité.</p>
              <Link className="text-link" href="/comprendre">Comprendre la différence <Icon name="arrow" size={15} /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Le graphe de connaissance</p>
              <h2>Suivre une question,<br />pas une promesse.</h2>
            </div>
            <p>Chaque affirmation renvoie à une ou plusieurs études, à un niveau de preuve, puis à ses limites. Les résultats d’un extrait ne deviennent jamais une recommandation.</p>
          </div>
          <div className="pathway-grid">
            <div className="pathway-step"><span className="pathway-step-number">01</span><h3>Pathologie</h3><p>Un sujet étudié, présenté sans diagnostic ni conseil de soin.</p></div>
            <div className="pathway-step"><span className="pathway-step-number">02</span><h3>Mécanisme observé</h3><p>Le modèle expérimental décrit ce qui a été mesuré.</p></div>
            <div className="pathway-step"><span className="pathway-step-number">03</span><h3>Plante & composé</h3><p>Une espèce, une partie et une préparation explicitement référencées.</p></div>
            <div className="pathway-step"><span className="pathway-step-number">04</span><h3>Étude & limites</h3><p>Le DOI ou PMID, les résultats et ce qu’ils ne démontrent pas.</p></div>
          </div>
          <div style={{ marginTop: 23 }}><Link className="text-link" href="/pathologies/paludisme">Parcourir le dossier paludisme <Icon name="arrow" size={16} /></Link></div>
        </div>
      </section>

      {exampleClaim && exampleStudy && examplePlant && (
        <section className="section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Un exemple concret</p>
                <h2>De l’affirmation<br />à sa limite.</h2>
              </div>
              <p>Voici comment une affirmation est tracée dans la base — du résultat publié jusqu’à ce qu’il ne démontre pas. Aucune étape n’est masquée.</p>
            </div>
            <div className="example-chain">
              <div className="example-step">
                <span className="example-step-label">01 · L’affirmation</span>
                <p className="example-claim">{exampleClaim.claimText}</p>
                <Link className="text-link" href={`/plantes/${examplePlant.plant.slug}`}>Fiche <em>{examplePlant.plant.scientificName}</em> <Icon name="arrow" size={14} /></Link>
              </div>
              <div className="example-step">
                <span className="example-step-label">02 · Le niveau de preuve</span>
                <EvidenceBadge level={exampleClaim.evidenceLevel} />
                <p>{exampleClaim.rationale}</p>
              </div>
              <div className="example-step">
                <span className="example-step-label">03 · La source</span>
                <p><strong>{exampleStudy.authors} ({exampleStudy.year})</strong><br />{exampleStudy.title}<br /><span className="example-journal">{exampleStudy.journal}</span></p>
                {exampleStudy.doi && <a className="doi-link" href={`https://doi.org/${exampleStudy.doi}`} target="_blank" rel="noreferrer">DOI : {exampleStudy.doi} <Icon name="external" size={12} /></a>}
                {exampleStudy.pmid && <a className="doi-link" href={`https://pubmed.ncbi.nlm.nih.gov/${exampleStudy.pmid}/`} target="_blank" rel="noreferrer">PMID : {exampleStudy.pmid} <Icon name="external" size={12} /></a>}
              </div>
              <div className="example-step example-step-limit">
                <span className="example-step-label">04 · La limite</span>
                <p>{exampleClaim.limitations}</p>
                <Link className="text-link" href="/preuves/methodologie">Que signifie ce niveau ? <Icon name="arrow" size={14} /></Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section section-tinted">
        <div className="wrap">
          <div className="tradition-notice">
            <span className="tradition-notice-icon"><Icon name="book" size={20} /></span>
            <div>
              <strong>Deux registres, jamais confondus.</strong>
              <p>Les usages traditionnels sont documentés dans un bloc distinct; ils ne sont pas une preuve d’efficacité scientifique.</p>
            </div>
            <Link className="text-link" href="/comprendre">Comprendre la différence <Icon name="arrow" size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Bibliographie · DOI et PubMed</p>
              <h2>Des résultats à leur contexte.</h2>
            </div>
            <Link className="text-link" href="/publications">Toute la bibliographie <Icon name="arrow" size={16} /></Link>
          </div>
          {latestStudies.length > 0 ? latestStudies.map((study) => <StudyCard key={study.id} study={study} associatedPlants={study.plants} />) : <div className="empty-note">Aucune publication n’est encore enregistrée.</div>}
        </div>
      </section>

      <section className="section section-compact section-tinted">
        <div className="wrap">
          <div className="section-heading" style={{ marginBottom: 0 }}>
            <div>
              <p className="section-kicker">Transparence d’abord</p>
              <h2>La preuve s’attache à l’affirmation.</h2>
              <p>Une même espèce peut avoir plusieurs propriétés étudiées et plusieurs niveaux de preuve. Les classements de cette version de démonstration sont provisoires et attendent une validation experte indépendante.</p>
            </div>
            <Link className="button button-primary" href="/preuves/methodologie">Lire la méthodologie <Icon name="arrow" size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Nos garanties</p>
              <h2>Ce que cette base<br />ne fera jamais.</h2>
            </div>
            <p>Contrairement aux groupes de discussion ou aux listes de remèdes, chaque information ici est traçable jusqu’à sa source — ou elle n’y figure pas.</p>
          </div>
          <div className="guarantee-grid">
            <article className="guarantee-card">
              <span className="guarantee-icon"><Icon name="book" size={19} /></span>
              <h3>Chaque affirmation est sourcée</h3>
              <p>DOI ou PMID obligatoire, lien direct vers la publication, auteurs et année affichés. Pas de source, pas d’affirmation.</p>
            </article>
            <article className="guarantee-card">
              <span className="guarantee-icon"><Icon name="shield" size={19} /></span>
              <h3>Les limites sont affichées</h3>
              <p>Modèle expérimental, extrait testé, ce que l’étude ne démontre pas : les limites accompagnent toujours le résultat.</p>
            </article>
            <article className="guarantee-card">
              <span className="guarantee-icon"><Icon name="leaf" size={19} /></span>
              <h3>Tradition et science séparées</h3>
              <p>Les usages rapportés sont documentés dans un registre distinct ; ils ne deviennent jamais un niveau de preuve.</p>
            </article>
            <article className="guarantee-card">
              <span className="guarantee-icon"><Icon name="flask" size={19} /></span>
              <h3>Aucune recommandation de soin</h3>
              <p>Pas de dose, pas de préparation conseillée, pas de diagnostic. Un résultat de laboratoire ne devient jamais un conseil.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Questions fréquentes</p>
              <h2>Tout ce que vous<br />vous demandez.</h2>
            </div>
          </div>
          <div className="faq-list">
            <details className="faq-item">
              <summary>Cette base remplace-t-elle un avis médical ?</summary>
              <p>Non. Elle documente des usages rapportés et des résultats d’études, avec leurs limites. Elle ne pose ni diagnostic ni recommandation de soin, et ne remplace jamais l’avis d’un professionnel de santé.</p>
            </details>
            <details className="faq-item">
              <summary>D’où viennent les études citées ?</summary>
              <p>Chaque étude est référencée par son DOI ou son PMID, avec un lien direct vers la publication. Les notices PubMed recueillies automatiquement restent dans une file de veille, en attente de vérification humaine, avant toute intégration.</p>
            </details>
            <details className="faq-item">
              <summary>Que signifie « préclinique » ?</summary>
              <p>Que le résultat provient d’essais en laboratoire, ex vivo ou sur modèles animaux. Il décrit ce qui a été mesuré dans ces conditions, sans démontrer un bénéfice ou une sécurité chez l’humain.</p>
            </details>
            <details className="faq-item">
              <summary>Pourquoi les usages traditionnels sont-ils séparés ?</summary>
              <p>Parce qu’un usage rapporté dans une communauté est une information précieuse sur les pratiques, mais pas une preuve d’efficacité. Les deux registres sont documentés côte à côte, jamais confondus.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Pour aller plus loin</p>
              <h2>Trois portes d’entrée<br />supplémentaires.</h2>
            </div>
          </div>
          <div className="further-grid">
            <Link className="further-card" href="/comprendre">
              <span className="further-tag">Comprendre</span>
              <h3>Tradition ou science ?</h3>
              <p>Les réflexes pour lire un usage rapporté sans le confondre avec une preuve d’efficacité.</p>
              <span className="text-link">Lire le guide <Icon name="arrow" size={15} /></span>
            </Link>
            <Link className="further-card" href="/preuves/methodologie">
              <span className="further-tag">Méthode</span>
              <h3>Comment les niveaux sont attribués</h3>
              <p>Les critères, les définitions et les limites de chaque niveau de preuve, en toute transparence.</p>
              <span className="text-link">Voir la méthode <Icon name="arrow" size={15} /></span>
            </Link>
            <Link className="further-card" href="/veille">
              <span className="further-tag">Veille</span>
              <h3>Les notices en attente</h3>
              <p>Les publications PubMed recueillies automatiquement, avant vérification humaine et intégration.</p>
              <span className="text-link">Consulter la veille <Icon name="arrow" size={15} /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-compact">
        <div className="wrap">
          <div className="veille-cta">
            <div>
              <p className="section-kicker">Veille bibliographique</p>
              <h2>Restez informé des nouvelles notices.</h2>
              <p>Chaque recherche interroge PubMed ; les notices retrouvées attendent une vérification humaine avant toute intégration. Consultez la file en cours.</p>
            </div>
            <Link className="button button-primary" href="/veille">Voir la veille <Icon name="arrow" size={15} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
