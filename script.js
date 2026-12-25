/* Project and publication content. Edit this array when adding new research. */
const projects = [
  {
      "id": "pigt",
      "title": "A Physics-Informed Graph Transformer (PIGT) Framework for OD-Agnostic Traffic Assignment",
      "category": [
        "traffic",
        "operations"
      ],
      "label": "Traffic Modeling",
      "status": "Ongoing Doctoral Research · Proposal Defended",
      "intro": "Estimate network-wide directed link flows from observed traffic data without requiring or estimating an OD matrix.",
      "description": "Conventional traffic assignment depends on origin–destination (OD) matrices, which can be costly to develop, difficult to update, and uncertain. This dissertation proposes a Physics-Informed Graph Transformer (PIGT) that estimates network-wide directed link flows directly from observed spatiotemporal traffic data. Unlike OD-dependent assignment approaches, the framework neither requires an OD matrix as input nor performs OD estimation as an intermediate step. It integrates temporal encoders, spatial graph attention, and traffic-flow physics in a unified architecture, with a Korean expressway network as the initial study setting. The study investigates whether observed traffic and sampled trajectories provide sufficient information to infer physically consistent network flows.",
      "objectives": [
        "Develop a direct OD-agnostic assignment framework that learns link-level traffic flows from observed traffic data.",
        "Embed established traffic-flow physics into graph learning to improve physical consistency.",
        "Assess the utility of sampled connected-vehicle trajectory data and evaluate accuracy, robustness and generalizability against a purely data-driven baseline."
      ],
      "approach": [
        "Data preparation and network representation: construct a directed graph of the expressway; integrate toll collection system (TCS) records for node-level trip generation and attraction, vehicle detection system (VDS) link-flow observations, and dedicated short-range communication (DSRC) trajectories for travel times, sampled trip counts and path–link incidence.",
        "Temporal modeling: encode evolving node- and link-level traffic conditions using Long Short-Term Memory (LSTM) networks.",
        "Spatial modeling: apply Graph Transformer attention across connected network elements to learn the spatial relationships among traffic states; decode representations into directed link-flow estimates.",
        "Physics-informed training: compute travel times from predicted flows using a differentiable Bureau of Public Roads (BPR) volume–delay function. Compare these with DSRC-observed travel times, and combine the physics-based error with a flow-prediction loss. Learn BPR shape parameters and link-specific capacities jointly with the model.",
        "Evaluation: assess predicted flows on held-out traffic observations, compare with a graph model without the physics term, and investigate sensitivity to the physics-loss weight; broader evaluation remains part of ongoing dissertation research."
      ],
      "findings": "Initial proposal-stage results indicate that the physics-informed model estimates link flows with predictive accuracy comparable to the purely data-driven baseline while learning BPR parameters and link capacities within physically reasonable ranges. Performance was also relatively stable across the tested physics-loss weights. These preliminary findings suggest the feasibility of OD-agnostic flow estimation; accuracy, scalability and generalizability are subject to further evaluation. Exact numerical results are not reported here.",
      "impact": "This work investigates a practical alternative for network flow estimation when OD information is outdated, incomplete or unavailable. The separate hourly OD-estimation paper accepted for TRB 2027 addresses a different inverse problem; OD estimation is not part of the dissertation framework.",
      "note": "Dissertation proposal defended; research and validation ongoing. Final defense anticipated late April or early May 2027. Initial findings are preliminary, not final dissertation results."
  },
  {
    id:"xsafe",title:"X-SAFE: Explainable Agentic AI for Roadway Safety",category:["safety","traffic"],label:"Safety AI",status:"Ongoing · 2026 Conference Poster",image:"assets/xsafe.jpg",alt:"Public X-SAFE research poster with agentic framework, crash prediction results, and human review workflow",caption:"X-SAFE research poster, ITSNJ Annual Meeting, 2026 (provided by the author).",poster:true,
    intro:"An interpretable crash-frequency model connected to an agentic workflow for evidence-grounded diagnosis and countermeasure support.",
    result:"93.0%",resultLabel:"top-5% hotspot precision on poster test set",
    description:"X-SAFE is a research prototype that brings together segment-level crash prediction, model explanations, evidence verification and analyst review. Its Concept-Group Additive Negative Binomial (CGA-NB) model is designed to support transparent count predictions.",
    approach:["Build an ex-ante segment-month panel after crash data quality checks and spatial matching.","Compare statistical and machine-learning count models, selecting an interpretable model within a predefined performance tolerance.","Connect forecasts to concept-group explanations, evidence-grounded countermeasure candidates, a verifier and human review."],
    impact:"The 2026 poster reports 93.0% top-5% hotspot precision and a test MAE of 0.957 crashes per segment-month for 2018–2019. These are prototype results; performance under temporal change requires separate evaluation. The workflow is decision support, not an automated policy or deployed agency system.",
    note:"Conference poster / research in progress; not presented as a peer-reviewed journal publication.",
    links:[{label:"View conference poster (PDF)",url:"assets/xsafe-poster.pdf"}]
  },
  {
    id:"patrol",title:"Scenario-Based Safety Service Patrol Route Prioritization",category:["safety","operations"],label:"Traffic operations",status:"Published · 2026",image:"assets/patrol.jpg",alt:"Published map of a representative candidate priority Safety Service Patrol route in red and its coverage corridor in blue",caption:"Figure 7, Hossain et al. (2026), Applied Sciences. CC BY 4.0; see linked article.",
    intro:"Ranking feasible direction-specific patrol routes using historical crash patterns across changing operating conditions.",
    result:"1,152",resultLabel:"scenario combinations evaluated",
    description:"This study develops a graph-based framework to reassess priority Safety Service Patrol routes using historical crash concentration under different time, weather, lighting and roadway surface conditions.",
    approach:["Segment major New Jersey interstate corridors into one-mile directional roadway segments and spatially match crashes.","Represent corridor connectivity using directed graphs and rank feasible routes using cumulative crash frequency.","Validate the stability of candidate routes with recent crash data."],
    impact:"The reported route-overlap scores were approximately 74–95% in validation, indicating spatial consistency for many high-crash routes. The approach supports shift-level planning within existing service areas; it does not demonstrate realized incident-clearance improvements.",
    links:[{label:"Read published article",url:"https://doi.org/10.3390/app16178894"}]
  },
  {
    id:"harsh-braking",title:"Connected-Vehicle Harsh Braking & Crash Risk",category:["safety"],label:"Connected vehicles",status:"Published · 2026",image:"assets/harsh-braking.jpg",alt:"Published map showing segments with concurrent harsh-braking events and crashes on New Jersey highways",caption:"Figure 10, Hossain et al. (2026), Vehicles. CC BY 4.0; see linked article.",
    intro:"Using connected-vehicle telematics and count models to study harsh braking as a surrogate indicator of highway crash risk.",
    result:"8.5M+",resultLabel:"connected-vehicle telemetry records analyzed",
    description:"This research integrates commercial-fleet telematics from Drivewyze and police-reported crashes to evaluate the relationship between harsh-braking activity and segment-level crash frequency on New Jersey interstates.",
    approach:["Identify harsh-braking events from telemetry using a deceleration threshold and spatially match events and crashes to one-mile highway segments.","Examine spatial and temporal patterns.","Estimate negative binomial and zero-inflated negative binomial regression models."],
    impact:"The preferred model associates an additional harsh-braking event with roughly 1% higher expected crash frequency. This is an association, not a causal claim or demonstrated real-time prediction. The study supports additional proactive safety screening alongside historical crash data.",
    links:[{label:"Read published article",url:"https://doi.org/10.3390/vehicles8030068"},{label:"NJDOT research showcase interview",url:"https://njdottechtransfer.net/interview-with-2025-njdot-research-showcase-poster-award-winner-md-tufajjal-hossain/"}]
  },
  {
    id:"waze",title:"Real-Time Traffic Incident Detection with Waze Data",category:["operations","traffic"],label:"Intelligent transportation systems",status:"Published · 2025",image:"assets/incident.jpg",alt:"Published figure illustrating detection of matched Waze alerts",caption:"Figure 4, Hossain et al. (2025), Information. CC BY 4.0; see linked article.",
    intro:"Evaluating crowdsourced traffic alerts and developing classifiers to distinguish alerts corresponding to reported crashes.",
    result:"82.5%",resultLabel:"reported Random Forest classification accuracy",
    description:"Crowdsourced navigation alerts offer wider traffic coverage but can be inaccurate or unverified. This project combined Waze alerts with official crash reports to model the factors associated with alert reliability and evaluate predictive classifiers.",
    approach:["Use density-based spatial-temporal matching to label alerts with reference crash records.","Estimate a binary logit model to identify factors associated with matching.","Compare machine-learning classifiers to identify alerts likely to correspond to reported crashes."],
    impact:"The Random Forest classifier achieved 82.5% accuracy, an F1 score of 82.8% and an ROC AUC of 0.90 in the reported evaluation. The results demonstrate promise for improving the reliability of crowdsourced alerts, not proof of operational deployment.",
    links:[{label:"Read published article",url:"https://doi.org/10.3390/info16060423"}]
  },
  {
    id:"pinn",title:"Physics-Informed Detection of Non-Recurrent Congestion",category:["traffic","operations"],label:"Traffic flow theory",status:"Co-authored · Published 2026",image:"assets/pinn.jpg",alt:"Published physics-informed neural-network training and non-recurrent congestion detection framework",caption:"Figure 1, Jeon et al. (2026), Symmetry. CC BY 4.0; see linked article.",
    intro:"A physics-constrained, label-free method to distinguish unexpected congestion from recurrent traffic patterns.",
    result:"17",resultLabel:"sensor stations along the Seoul Ring Expressway",
    description:"In this collaborative study, a Physics-Informed Neural Network (PINN) estimates a physically consistent baseline of normal traffic conditions using the Lighthill–Whitham–Richards (LWR) conservation law. Departures from the baseline flag possible non-recurrent congestion.",
    approach:["Embed the LWR conservation law and a two-regime fundamental diagram in the learning process.","Balance detector data fit and physics residuals.","Evaluate the framework on six months of 15-minute sensor data from a 12-km section of the Seoul Ring Expressway."],
    impact:"This framework offers a reproducible way to identify congestion anomalies using routine detector data, supporting the investigation of potential incidents in traffic management.",
    links:[{label:"Read published article",url:"https://doi.org/10.3390/sym18081394"}]
  },
  {
    id:"aadt",title:"Evaluation of FHWA-Method AADT Estimates",category:["operations"],label:"Traffic monitoring",status:"NJDOT · Completed 2026",diagram:["Hourly traffic counts","Annual average daily traffic"],diagramJoin:"→",
    intro:"Comparing traffic volume estimates across reporting years, traffic-volume ranges and roadway functional classifications.",
    result:"2023–25",resultLabel:"study years",
    description:"This NJDOT-sponsored project evaluated Annual Average Daily Traffic (AADT) estimates generated using an FHWA method against corresponding reference AADT data in New Jersey.",
    approach:["Harmonize hourly-count data with reference traffic-volume records.","Calculate traffic-volume estimates and examine agreement by year, volume group and roadway functional class.","Communicate findings and data-quality considerations to transportation practitioners."],
    impact:"The work supports agency understanding of the suitability and limitations of traffic-volume estimation methods for planning and monitoring.",
    note:"General project description only. The agency report, internal figures and detailed findings are not available for download."
  },
  {
    id:"openreach",title:"Crash & Traffic Incident Data Reconciliation",category:["safety","operations"],label:"Safety data quality",status:"NJDOT-sponsored · Ongoing",diagram:["Police-reported crash records","Traffic operations event logs"],diagramJoin:"+",
    intro:"Investigating how differences in roadway location, timing and event characteristics affect matching between transportation data sources.",
    description:"This ongoing NJDOT-sponsored study compares police-reported crash records with traffic operations incident data, focusing on spatial-temporal reconciliation and understanding differences in data coverage.",
    approach:["Match roadway identifiers, directions, mileposts and time windows across data sources.","Evaluate sensitivity to spatial and temporal matching criteria.","Examine the characteristics and data-quality considerations associated with unmatched records."],
    impact:"The study aims to help transportation agencies interpret differences between their crash and operational incident data systems.",
    note:"General description of an ongoing agency project; internal data, draft figures and unreleased results are intentionally omitted."
  },
  {
    id:"traffic-counts",title:"Connected-Vehicle Traffic Count Estimation",category:["operations","traffic"],label:"Intelligent transportation systems",status:"NJDOT · Completed 2023",diagram:["Vehicle trajectories","Traffic-monitoring insights"],diagramJoin:"→",
    intro:"Exploring high-resolution connected-vehicle trajectories as a complementary source for traffic counts and transportation monitoring.",
    description:"Working with the ITS Resource Center, I investigated the potential of high-resolution connected-vehicle trajectory data to supplement conventional traffic counts and supported roadside sensor deployment.",
    approach:["Process and analyze high-resolution connected-vehicle trajectories for traffic-monitoring applications.","Explore complementary data collection and roadside sensor technologies for practical traffic monitoring."],
    impact:"This work examines supplemental data sources that could support transportation monitoring and agency decision-making.",
    note:"General project description; unpublished reports and agency data are not included."
  },
  {
    id:"its-scans",title:"ITS Best Practices & Transportation Operations",category:["operations"],label:"ITS & TSM&O",status:"NJDOT · Completed 2023–25",
    diagram:["National ITS practices","Agency decision support"],diagramJoin:"→",
    intro:"National practice reviews covering traffic detection and analytics, 511 traveler information, freeway management and arterial management.",
    description:"Through four ITS best-practice scan memoranda prepared for NJDOT, I reviewed national intelligent transportation systems (ITS) and transportation systems management and operations (TSM&O) practices. My role included reviewing case studies, authoring case study summaries and drafting recommendations.",
    approach:["Traffic Detection and Analytics (2025): examine transportation sensing, detection and analytical approaches for system monitoring.","National Review of 511 Traveler Information Systems (2024): review practices in traveler information and communications.","Freeway Management and Arterial Management (2023): examine management strategies, operational technologies and agency practices for freeway and arterial networks."],
    impact:"The scans help identify relevant operational practices and emerging ITS approaches for transportation agencies to consider.",
    note:"General topic overview only; individual case studies, internal recommendations and agency reports are intentionally not reproduced."
  },
  {
  "id": "hourly-od",
  "title": "Physics-Informed Hourly Origin–Destination Estimation",
  "category": [
    "traffic",
    "operations"
  ],
  "label": "Network Modeling",
  "status": "TRB 2027 · Accepted for Presentation",
  "intro": "Estimating hourly OD demand from partial traffic observations without a seed OD matrix.",
  "description": "Estimating time-varying origin–destination demand is an underdetermined inverse problem when only limited traffic observations are available. This separate research application adapts the PIGT approach to infer hourly OD demand without assuming a seed matrix. It investigates graph learning and physics constraints as a way to regularize the estimation problem.",
  "objectives": [
    "Estimate hourly OD demand without an assumed seed matrix.",
    "Investigate how graph learning and physics constraints can regularize estimation under incomplete traffic observations."
  ],
  "approach": [
    "Use partial traffic observations as the model inputs.",
    "Adapt physics-informed graph learning to infer temporally varying origin–destination demand.",
    "Use traffic-flow physics to constrain the underdetermined inverse problem."
  ],
  "findings": "The conference paper has been accepted for presentation; detailed model performance and unpublished findings are not reproduced here.",
  "impact": "This is an OD-estimation study, distinct from the direct, OD-agnostic link-flow estimation in the doctoral dissertation.",
  "note": "Accepted for presentation at TRB 2027 (TRBAM-27-04930); journal manuscript in preparation.",
  "links": [
    {
      "label": "View Conference Paper Listing",
      "url": "#publications",
      "internal": true
    }
  ]
},
  {
  "id": "llm-severity",
  "title": "Crash Severity Prediction with Large Language Models",
  "category": [
    "safety",
    "traffic"
  ],
  "label": "Language Models & Safety",
  "status": "2024 ITSNJ Poster · Best Poster Award",
  "intro": "Exploring synthesized crash description narratives and large language models for traffic crash severity prediction.",
  "description": "This conference research explored how synthesized narratives of traffic crashes can be leveraged by large language models for crash-severity prediction. It investigated a language-based approach to roadway safety analysis.",
  "objectives": [
    "Explore the use of synthesized crash narratives as model inputs.",
    "Investigate large language models for crash severity prediction."
  ],
  "approach": [
    "Represent crash information through synthesized crash description narratives.",
    "Apply a large language model to the crash-severity prediction task."
  ],
  "findings": "My research colleague and I received the Best Poster Award at the 2024 ITSNJ Annual Meeting for this work. No detailed model performance metrics are presented here.",
  "image": "assets/gallery/itsnj-2024-best-poster.webp",
  "alt": "Md Tufajjal Hossain and his research colleague with their award-winning traffic crash severity prediction poster at the 2024 ITSNJ Annual Meeting",
  "caption": "With my research colleague and our award-winning poster at the ITSNJ Annual Meeting, Princeton, NJ · October 2024.",
  "impact": "The project illustrates the potential role of language-based representations in transportation safety research.",
  "note": "Presented as a conference poster at the ITSNJ Annual Meeting in October 2024 and recognized with a shared Best Poster Award; no peer-reviewed journal publication is claimed."
}
];

const detailSupplements = {
  "xsafe": {
    "objectives": [
      "Predict monthly crash frequency at the roadway segment level and identify potential safety hotspots.",
      "Produce interpretable forecasts and connect them to an evidence-grounded, human-reviewed safety workflow."
    ],
    "findings": "The 2026 public poster reports 93.0% precision among the top 5% of hotspot predictions and a mean absolute error of 0.957 crashes per segment-month on the 2018–2019 test period. These are prototype evaluation results, not evidence of agency deployment or performance during later distribution shifts.",
    "statusDetail": "Ongoing research; publicly presented in 2026 at ITSNJ and NJDOT. The associated journal manuscript is in preparation."
  },
  "patrol": {
    "objectives": [
      "Identify feasible candidate patrol routes according to crash concentration, direction and operating conditions.",
      "Assess whether candidate high-priority routes are spatially stable in a later validation period."
    ],
    "findings": "Across 1,152 scenario combinations, crash concentrations varied with direction, time and operating conditions. Some priority routes remained stable, while others shifted. Validation route overlap was approximately 74–95%. The study evaluated route consistency, not measured response-time or secondary-crash reductions.",
    "statusDetail": "Peer-reviewed article published in Applied Sciences (2026); poster presented at TRB 2026 and ITSNJ 2025."
  },
  "harsh-braking": {
    "objectives": [
      "Examine the spatial and temporal relationship between harsh-braking events and reported crashes.",
      "Quantify the association with segment-level crash frequency and assess the value of telematics for proactive safety screening."
    ],
    "findings": "The preferred zero-inflated negative binomial model found a statistically significant positive association: an additional harsh-braking event was associated with approximately 1% higher expected crash frequency. The finding is associational and does not establish a causal effect.",
    "statusDetail": "Peer-reviewed article published in Vehicles (2026); oral and poster presentation, NJDOT Research Showcase (2025), Best Poster Award."
  },
  "waze": {
    "objectives": [
      "Identify conditions and alert attributes associated with reliable crowdsourced incident reports.",
      "Train and evaluate models that classify whether Waze alerts correspond to reported crashes."
    ],
    "findings": "Random Forest achieved 82.5% accuracy, an F1 score of 82.8%, and ROC AUC of 0.90 in the reported evaluation. Time of day, alert ratings and road type were important predictors. This demonstrates classification potential, not measured operational response-time improvements.",
    "statusDetail": "Peer-reviewed article published in Information (2025); poster presented at TRB 2025 and related ITSNJ/NJIT research showcases."
  },
  "pinn": {
    "objectives": [
      "Distinguish unexpected congestion from recurring bottlenecks without relying on labeled incidents.",
      "Construct a physically consistent baseline of normal traffic states using detector observations and traffic-flow theory."
    ],
    "findings": "On the Seoul Ring Expressway case study, observed-density departures beyond a tolerance relative to the PINN baseline flagged non-recurrent congestion separately from recurring peak-period congestion. The method was evaluated on held-out traffic observations; its broader operational applicability warrants further evaluation.",
    "statusDetail": "Co-authored peer-reviewed article published in Symmetry (2026)."
  },
  "aadt": {
    "objectives": [
      "Evaluate the agreement of FHWA-method AADT estimates with reference AADT records in New Jersey.",
      "Compare estimation performance across years, volume groups and roadway functional classes."
    ],
    "findings": "The completed evaluation provides comparisons to inform transportation monitoring and planning. Detailed results from the NJDOT technical report are not released on this portfolio.",
    "statusDetail": "NJDOT-sponsored project; final technical report prepared in 2026."
  },
  "openreach": {
    "objectives": [
      "Assess alignment between police-reported crash records and transportation operations incident records.",
      "Investigate how roadway location, event timing, and event characteristics relate to unmatched crashes."
    ],
    "findings": "Analysis is ongoing. No agency-specific matching rates, internal data, or draft findings are presented publicly.",
    "statusDetail": "Ongoing NJDOT-sponsored research."
  },
  "traffic-counts": {
    "objectives": [
      "Investigate the potential of connected-vehicle trajectories as complementary traffic count information.",
      "Explore data-processing and sensor approaches for practical transportation monitoring."
    ],
    "findings": "The completed study examined the feasibility of supplemental traffic counts; detailed outcomes remain in the agency technical report. No unpublished performance metrics are reproduced.",
    "statusDetail": "Final NJDOT technical report prepared in 2023; related poster presented at the 25th NJDOT Research Showcase."
  },
  "its-scans": {
    "objectives": [
      "Review national ITS and transportation systems management and operations practices relevant to NJDOT.",
      "Summarize case studies and identify general operational approaches for agency consideration."
    ],
    "findings": "Four technical memoranda were prepared covering traffic detection and analytics, 511 traveler information systems, freeway management and arterial management. Individual case studies and internal recommendations are not reproduced.",
    "statusDetail": "Completed best-practice scan reports: arterial and freeway management (2023), 511 traveler information (2024), traffic detection and analytics (2025)."
  }
};

const publications = [
  {year:2027,type:"conference",title:"Physics-Informed Graph Transformer (PIGT) for Hourly Origin–Destination Estimation from Partial Traffic Observations",authors:"Hossain, M. T., & Lee, J.",venue:"106th Transportation Research Board Annual Meeting, Washington, D.C. · TRBAM-27-04930",status:"Accepted for presentation"},
  {year:2026,type:"journal",title:"A Data-Driven Framework for Scenario-Based Safety Service Patrol Route Prioritization Using Historical Crash Data",authors:"Hossain, M. T., Lee, J., Besenski, D., Ban, J., & Spasovic, L.",venue:"Applied Sciences, 16(17), 8894",url:"https://doi.org/10.3390/app16178894"},
  {year:2026,type:"journal",title:"Physics-Informed Neural Networks for Non-Recurrent Traffic Congestion Detection: A Case Study on the Seoul Ring Expressway",authors:"Jeon, W., Lee, J., Kim, J., & Hossain, M. T.",venue:"Symmetry, 18(8), 1394",url:"https://doi.org/10.3390/sym18081394"},
  {year:2026,type:"journal",title:"Evaluating Harsh Braking Events as a Surrogate Measure of Crash Risk Using Connected-Vehicle Telematics",authors:"Hossain, M. T., Lee, J., Besenski, D., & Spasovic, L.",venue:"Vehicles, 8(3), 68",url:"https://doi.org/10.3390/vehicles8030068"},
  {year:2026,type:"conference",title:"A Data-Driven Framework for Optimal Safety Service Patrol Route Identification Based on Historical Crash Data",authors:"Hossain, M. T., Lee, J., Besenski, D., Ban, J., & Spasovic, L.",venue:"105th Transportation Research Board Annual Meeting, Washington, D.C.",status:"Presented"},
  {year:2025,type:"journal",title:"Developing a Prediction Model for Real-Time Incident Detection Leveraging User-Oriented Participatory Sensing Data",authors:"Hossain, M. T., Lee, J., Besenski, D., Dimitrijevic, B., & Spasovic, L.",venue:"Information, 16(6), 423",url:"https://doi.org/10.3390/info16060423"},
  {year:2025,type:"conference",title:"Real-Time Incident Detection Through Predictive Modeling of Crowdsourced Waze Data",authors:"Hossain, M. T., Lee, J., Besenski, D., & Spasovic, L.",venue:"104th Transportation Research Board Annual Meeting, Washington, D.C.",status:"Presented"},
  {"year": 2019, "type": "proceedings", "title": "Parking Problem Analysis at the Town Center of Rangamati Municipality", "authors": "Chakma, M., Hossain, M. T., & Pramanik, M. A.", "venue": "2nd International Conference on Planning, Architecture and Civil Engineering, RUET, Bangladesh · ISBN 978-984-34-5881-0", "status": "Conference Proceedings"},
  {"year": 2018, "type": "proceedings", "title": "Analysis of Traffic Intensity Variation in Major Intersections of a Secondary City in Bangladesh: A Case Study on Pabna Municipality", "authors": "Hossain, M. T., Sadat, N. M., Chakma, M., & Hossain, N.", "venue": "4th International Conference on Advances in Civil Engineering, CUET, Bangladesh · ISBN 978-984-34-5617-5", "status": "Conference Proceedings"},
  {"year": 2017, "type": "proceedings", "title": "Traffic Pattern Analysis of an Urban Area: A Case Study of Pabna Municipality in Bangladesh", "authors": "Rana, S. M., Hossain, M. T., & Sadat, N. M.", "venue": "1st International Conference on Planning, Architecture and Civil Engineering, RUET, Bangladesh · ISBN 978-984-34-2155-8", "status": "Conference Proceedings"}
];

/* UI behavior — all interactions work without frameworks or a backend. */
const qs = (selector, root=document) => root.querySelector(selector);
const qsa = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const escape = escapeHtml;
const highlightAuthor = (s) => escape(s).replace(/Hossain, M\. T\./g,"<strong>Hossain, M. T.</strong>");
const projectGrid = qs("#project-grid");
const pubList = qs("#publication-list");
const projectDialog = qs("#project-dialog");
let projectFilter="all", pubFilter="all", dialogOrigin=null, openedProject=null;

const covers = {
  "xsafe":0,"patrol":1,"harsh-braking":2,"waze":3,"pinn":4,"aadt":5,"openreach":6,"traffic-counts":7,"its-scans":8,"hourly-od":9,"llm-severity":10
};
function projectImage(p){
  if(Object.hasOwn(covers,p.id)) return '<div class="project-image cover-art cover-'+covers[p.id]+'" role="img" aria-label="Illustrative cover art for '+escape(p.title)+'"><span class="cover-caption">Conceptual imagery</span></div>';
  if(p.image) return '<div class="project-image"><img loading="lazy" src="'+escape(p.image)+'" alt="'+escape(p.alt)+'"></div>';
  return '<div class="project-image"><div class="project-illustration" role="img" aria-label="Conceptual illustration: '+escape(p.diagram.join(" and "))+'"><span class="illustration-block">'+escape(p.diagram[0])+'</span><span class="illustration-divider" aria-hidden="true">'+escape(p.diagramJoin)+'</span><span class="illustration-block">'+escape(p.diagram[1])+'</span></div><span class="graphic-caption">Conceptual illustration</span></div>';
}

function renderProjects(){
  const selected = projects.filter(p=>p.id!=="pigt"&&(projectFilter==="all"||p.category.includes(projectFilter)));
  projectGrid.innerHTML = selected.map(p=>`
  <article class="project-card">
    ${projectImage(p)}
    <div class="project-body">
      <div class="project-meta"><span>${escape(p.label)}</span><span>${escape(p.status)}</span></div>
      <h4>${escape(p.title)}</h4><p>${escape(p.intro)}</p>
      ${p.result ? '<div class="project-result"><strong>'+escape(p.result)+'</strong><span>'+escape(p.resultLabel)+'</span></div>' : ''}
      <button type="button" class="project-action" data-project="${escape(p.id)}" aria-label="Project details: ${escape(p.title)}">Read More <span aria-hidden="true">↗</span></button>
    </div>
  </article>`).join("");
}
function renderPublications(){
  const search = qs("#publication-search").value.trim().toLowerCase();
  const filtered = publications.filter(p=>(pubFilter==="all"||p.type===pubFilter||(pubFilter==="conference"&&p.type==="proceedings")) && (!search || [p.title,p.authors,p.venue,String(p.year),p.status].join(" ").toLowerCase().includes(search)));
  qs("#publication-count").textContent = filtered.length+" "+(filtered.length===1?"publication":"publications");
  if(!filtered.length){pubList.innerHTML='<p class="empty-results">No matching publications. Try a different search term or filter.</p>';return;}
  pubList.innerHTML=filtered.map(p=>`
    <article class="publication-item">
      <div class="publication-year">${p.year}</div>
      <div class="publication-main">
        ${p.url ? '<a class="publication-title" target="_blank" rel="noopener" href="'+escape(p.url)+'">'+escape(p.title)+'</a>':'<h3 class="publication-title">'+escape(p.title)+'</h3>'}
        <p class="publication-authors">${highlightAuthor(p.authors)}</p>
        <p class="publication-venue">${escape(p.venue)}</p>
      </div>
      <div class="publication-link"><span class="pub-type">${p.type==="journal"?"Journal Article":escape(p.status||"Conference")}</span>${p.url?'<a href="'+escape(p.url)+'" target="_blank" rel="noopener">Article</a>':''}</div>
    </article>`).join("");
}
function setActive(buttons, active){
  buttons.forEach(b=>{const selected=b===active;b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected));});
}
qsa("[data-filter]").forEach(b=>b.addEventListener("click",()=>{projectFilter=b.dataset.filter;setActive(qsa("[data-filter]"),b);renderProjects();}));
qsa("[data-publication]").forEach(b=>b.addEventListener("click",()=>{pubFilter=b.dataset.publication;setActive(qsa("[data-publication]"),b);renderPublications();}));
qs("#publication-search").addEventListener("input",renderPublications);
renderProjects();renderPublications();

function showProject(id, origin){
  const p=projects.find(x=>x.id===id);
  if(!p) return;
  const d=detailSupplements[p.id]||p;
  dialogOrigin=origin||document.activeElement;openedProject=id;
  const links=(p.links||[]).map((l,i)=>'<a class="button '+(i?"secondary":"")+'" href="'+escape(l.url)+'" '+(l.internal?'data-dialog-nav="true"':'target="_blank" rel="noopener"')+'>'+escape(l.label)+'</a>').join("");
  const list=items=>'<ul>'+items.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ul>';
  qs("#dialog-content").innerHTML=`
  <div class="dialog-top"><p class="dialog-meta">${escape(p.label)}</p><span class="dialog-status">${escape(p.status)}</span></div>
  <h2 id="dialog-title">${escape(p.title)}</h2>
  ${p.id==="pigt"?'<div class="dialog-dissertation-art" role="img" aria-label="Conceptual illustration of graph-based traffic flow estimation"></div>':""}
  <div class="dialog-detail">
    <section class="detail-section"><h3>Abstract</h3><p>${escape(p.description)}</p></section>
    <section class="detail-section"><h3>Research Objectives</h3>${list(d.objectives||p.objectives||[])}</section>
    <section class="detail-section"><h3>Methodology</h3>${list(p.approach)}</section>
    ${p.image?'<figure class="dialog-figure"><img src="'+escape(p.image)+'" alt="'+escape(p.alt)+'"><figcaption>'+escape(p.caption)+'</figcaption></figure>':""}
    <section class="detail-section findings-section"><h3>${p.id==="pigt"?"Initial Results (Preliminary)":"Results &amp; Findings"}</h3><p>${escape(d.findings||p.findings||p.impact)}</p></section>
    <section class="detail-section"><h3>Practical Significance</h3><p>${escape(p.impact)}</p></section>
    <section class="detail-section status-section"><h3>Research Status</h3><p>${escape(d.statusDetail||p.note||p.status)}</p></section>
  </div>
  ${links?'<div class="dialog-links">'+links+'</div>':""}`;
  if(!projectDialog.open) projectDialog.showModal();
  document.body.classList.add("modal-open");
  projectDialog.scrollTop=0; qs("#dialog-close").focus();
}
document.addEventListener("click",e=>{
  const button=e.target.closest("[data-project]");
  if(button) showProject(button.dataset.project,button);
  const link=e.target.closest("[data-dialog-nav]");
  if(link) projectDialog.close();
});
qs("#dialog-close").addEventListener("click",()=>projectDialog.close());
projectDialog.addEventListener("click",e=>{if(e.target===projectDialog)projectDialog.close();});
projectDialog.addEventListener("close",()=>{document.body.classList.remove("modal-open");if(dialogOrigin&&document.contains(dialogOrigin))dialogOrigin.focus({preventScroll:true});openedProject=null;});
const toggle=qs(".menu-toggle");
const nav=qs("#main-nav");
function closeMenu(){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
qsa("a",nav).forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape") closeMenu();});
window.addEventListener("resize",()=>{if(window.innerWidth>1140)closeMenu();});
const themeBtn=qs("#theme-toggle");
function syncThemeLabel(){const dark=document.documentElement.dataset.theme==="dark";themeBtn.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");themeBtn.title=dark?"Switch to light mode":"Switch to dark mode";}
themeBtn.addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;try{localStorage.setItem("mth-theme",next);}catch(e){}syncThemeLabel();});
syncThemeLabel();

const navLinks=qsa("a",nav);
function syncNav(){
  const positions=navLinks.map(a=>({a,section:qs(a.getAttribute("href"))})).filter(x=>x.section);
  let active=positions[0];
  for(const item of positions){if(item.section.getBoundingClientRect().top<=125)active=item;}
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-20)active=positions[positions.length-1];
  for(const item of positions){item.a.classList.toggle("is-active",item===active);if(item===active)item.a.setAttribute("aria-current","location");else item.a.removeAttribute("aria-current");}
}
let scrollScheduled=false;
window.addEventListener("scroll",()=>{if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(()=>{syncNav();scrollScheduled=false;});}},{passive:true});
syncNav();
qs("#copy-email").addEventListener("click",async()=>{
  try{
    await navigator.clipboard.writeText("mh684@njit.edu");
    qs("#copy-message").textContent="Email address copied.";
  }catch(e){
    qs("#copy-message").textContent="Select and copy the email address above.";
  }
});
qs(".hero-credit a").addEventListener("click",()=>{qs("#image-credits").open=true;});
if(location.hash==="#image-credits")qs("#image-credits").open=true;
const initialProject=new URLSearchParams(location.search).get("project");
if(initialProject)showProject(initialProject,null);


const galleryPhotos = [{"src": "assets/gallery/photo-01.webp", "caption": "TRB Annual Meeting", "year": "2026"}, {"src": "assets/gallery/photo-02.webp", "caption": "TRB Annual Meeting", "year": "2026"}, {"src": "assets/gallery/photo-03.webp", "caption": "Dissertation proposal presentation", "year": "2026"}, {"src": "assets/gallery/photo-04.webp", "caption": "ITSNJ Annual Conference", "year": "2026"}, {"src": "assets/gallery/photo-05.webp", "caption": "NJDOT Annual Conference", "year": "2026"}, {"src": "assets/gallery/photo-06.webp", "caption": "NRBP Newark Transportation Symposium · Rutgers–Newark", "year": "2026"}, {"src": "assets/gallery/photo-07.webp", "caption": "High Impact Presentations · Dale Carnegie training at NJIT", "year": "2026"}, {"src": "assets/gallery/photo-08.webp", "caption": "TRB Annual Meeting", "year": "2025"}, {"src": "assets/gallery/photo-09.webp", "caption": "ITSNJ Annual Conference", "year": "2025"}, {"src": "assets/gallery/photo-10.webp", "caption": "NJDOT Annual Conference", "year": "2025"}, {"src": "assets/gallery/photo-11.webp", "caption": "NJDOT presentation", "year": "2025"}, {"src": "assets/gallery/photo-12.webp", "caption": "Dana Knox Research Showcase · NJIT", "year": "2025"}, {"src": "assets/gallery/photo-13.webp", "caption": "GSA Research Showcase", "year": "2025"}, {"src": "assets/gallery/photo-14.webp", "caption": "ITSNJ Annual Conference", "year": "2024"}, {"src": "assets/gallery/itsnj-2024-best-poster.webp", "caption": "ITSNJ Annual Meeting · Joint Best Poster Award", "year": "2024"}, {"src": "assets/gallery/photo-15.webp", "caption": "25th NJDOT Research Showcase · poster presentation", "year": "2023"}];

/* Motion controls: users can stop background video and rotating portrait together. */
const motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");
const trafficVideo=qs("#traffic-video");
const heroMotion=qs("#hero-motion");
const portraitSlides=qsa(".portrait-slide");
let currentPortrait=0, portraitTimer=null, motionPaused=motionPreference.matches;
const portraitDots=qs("#portrait-dots");
portraitDots.innerHTML=portraitSlides.map((slide,i)=>`<button type="button" data-portrait-index="${i}" aria-label="Show photograph ${i+1}: ${escape(slide.dataset.title)}" aria-pressed="${i===0}"></button>`).join("");
function updatePortrait(next){
  portraitSlides[currentPortrait].classList.remove("is-current");
  portraitSlides[currentPortrait].setAttribute("aria-hidden","true");
  currentPortrait=(next+portraitSlides.length)%portraitSlides.length;
  const slide=portraitSlides[currentPortrait];
  slide.classList.add("is-current");slide.removeAttribute("aria-hidden");
  qs("#portrait-title").textContent=slide.dataset.title;
  qs("#portrait-subtitle").textContent=slide.dataset.subtitle;
  qsa("[data-portrait-index]",portraitDots).forEach((dot,i)=>dot.setAttribute("aria-pressed",String(i===currentPortrait)));
}
function startPortraitTimer(){
  clearInterval(portraitTimer);portraitTimer=null;
  if(!motionPaused)portraitTimer=setInterval(()=>updatePortrait(currentPortrait+1),5000);
}
function setHeroMotion(paused){
  motionPaused=paused;
  startPortraitTimer();
  if(paused){trafficVideo.pause();}
  else{trafficVideo.muted=true;trafficVideo.play().catch(()=>{});}
  heroMotion.textContent=paused?"▶":"Ⅱ";
  heroMotion.setAttribute("aria-label",paused?"Play motion":"Pause motion");
  heroMotion.title=paused?"Play motion":"Pause motion";
  heroMotion.setAttribute("aria-pressed",String(paused));
}
portraitDots.addEventListener("click",e=>{const b=e.target.closest("[data-portrait-index]");if(b){updatePortrait(Number(b.dataset.portraitIndex));startPortraitTimer();}});
heroMotion.addEventListener("click",()=>setHeroMotion(!motionPaused));
motionPreference.addEventListener("change",e=>setHeroMotion(e.matches));
setHeroMotion(motionPaused);

/* Gallery: autoplay when in view, cross-fade one image at a time. */
let galleryIndex=0,galleryTimer=null,galleryPlaying=!motionPreference.matches,galleryVisible=false,galleryToken=0;
const galleryThumbs=qs("#gallery-thumbs");
const galleryLayers=[qs("#gallery-main"),qs("#gallery-next-layer")];
let activeLayer=0;
const galleryPlay=qs("#gallery-play");
const progress=qs("#gallery-progress-fill");
galleryThumbs.innerHTML=galleryPhotos.map((photo,i)=>`<button class="gallery-thumb" type="button" data-gallery-index="${i}" aria-label="View ${escape(photo.caption)}, ${photo.year}, photo ${i+1}" aria-pressed="${i===0}"><img src="${escape(photo.src)}" alt="" loading="lazy"><span>${photo.year}</span></button>`).join("");
function updateGallery(next,focusThumb=false){
  const newIndex=(next+galleryPhotos.length)%galleryPhotos.length;
  if(newIndex===galleryIndex)return;
  galleryIndex=newIndex;
  const photo=galleryPhotos[galleryIndex], token=++galleryToken;
  const nextLayer=1-activeLayer, incoming=galleryLayers[nextLayer], outgoing=galleryLayers[activeLayer];
  incoming.src=photo.src;
  const display=()=>{
    if(token!==galleryToken)return;
    incoming.alt=photo.caption+", "+photo.year;
    incoming.removeAttribute("aria-hidden");outgoing.setAttribute("aria-hidden","true");
    incoming.classList.add("is-visible");outgoing.classList.remove("is-visible");
    activeLayer=nextLayer;
    qs("#gallery-title").textContent=photo.caption;
    qs("#gallery-year").textContent=photo.year;
    qs("#gallery-count").textContent=(galleryIndex+1)+" / "+galleryPhotos.length;
  };
  if(incoming.complete&&incoming.naturalWidth)display();else incoming.decode().then(display).catch(()=>display());
  qsa(".gallery-thumb",galleryThumbs).forEach((thumb,i)=>{
    thumb.setAttribute("aria-pressed",String(i===galleryIndex));
    if(i===galleryIndex){
      const left=thumb.offsetLeft;
      if(left<galleryThumbs.scrollLeft||left+thumb.offsetWidth>galleryThumbs.scrollLeft+galleryThumbs.clientWidth)
        galleryThumbs.scrollTo({left:left-galleryThumbs.clientWidth/2+thumb.offsetWidth/2,behavior:motionPreference.matches?"instant":"smooth"});
      if(focusThumb)thumb.focus({preventScroll:true});
    }
  });
}
function resetProgress(){
  progress.classList.remove("gallery-progress-running");void progress.offsetWidth;
  if(galleryPlaying&&galleryVisible&&!document.hidden)progress.classList.add("gallery-progress-running");
}
function syncGalleryTimer(){
  clearInterval(galleryTimer);galleryTimer=null;
  if(galleryPlaying&&galleryVisible&&!document.hidden)galleryTimer=setInterval(()=>{updateGallery(galleryIndex+1);resetProgress();},6000);
  resetProgress();
}
function setGalleryPlay(playing){
  galleryPlaying=playing;syncGalleryTimer();
  galleryPlay.textContent=playing?"Ⅱ":"▶";
  galleryPlay.setAttribute("aria-pressed",String(playing));
  galleryPlay.setAttribute("aria-label",playing?"Pause automatic slideshow":"Play automatic slideshow");
  galleryPlay.title=playing?"Pause Slideshow":"Play Slideshow";
}
qs("#gallery-prev").addEventListener("click",()=>{setGalleryPlay(false);updateGallery(galleryIndex-1);});
qs("#gallery-next").addEventListener("click",()=>{setGalleryPlay(false);updateGallery(galleryIndex+1);});
galleryThumbs.addEventListener("click",e=>{const b=e.target.closest("[data-gallery-index]");if(b){setGalleryPlay(false);updateGallery(Number(b.dataset.galleryIndex));}});
galleryPlay.addEventListener("click",()=>setGalleryPlay(!galleryPlaying));
motionPreference.addEventListener("change",e=>setGalleryPlay(!e.matches));
document.addEventListener("visibilitychange",syncGalleryTimer);
if("IntersectionObserver" in window){
  new IntersectionObserver(entries=>{galleryVisible=entries[0].isIntersecting;syncGalleryTimer();},{threshold:.1}).observe(qs(".gallery-photo"));
}else galleryVisible=true;
setGalleryPlay(galleryPlaying);

// Road-map contents: real section destinations, live position, optional category filters.
(function initRoadmap(){
  const panel=qs("#roadmap-panel"), launch=qs("#roadmap-launch");
  if(!panel||!launch)return;
  const desktop=window.matchMedia("(min-width:1280px)");
  const scrollBox=qs(".roadmap-scroll",panel), routeNav=qs(".roadmap-nav",panel);
  const backdrop=qs("#roadmap-backdrop"), closeButton=qs("#roadmap-close");
  const groups=qsa(".roadmap-group",panel).map(el=>({
    el, id:el.dataset.roadmapSection, target:document.getElementById(el.dataset.roadmapSection),
    main:qs(".roadmap-section-link",el), children:qsa(".roadmap-sub-link",el).map(link=>({
      link,target:document.getElementById(link.hash.slice(1)),project:link.dataset.roadmapProject,
      publication:link.dataset.roadmapPublication
    }))
  }));
  let activeGroup=null, currentLink=null, updatePending=false, lastPageScroll=null;
  document.documentElement.classList.add("roadmap-ready");

  // Stable route coordinates. Each link's location is paired with its real page
  // position; adjacent points are interpolated on every animation frame.
  // Only the selected filter is used when multiple shortcuts share one anchor.
  function syncRouteMarker(threshold,max,follow){
    if(!routeNav||!routeNav.getClientRects().length)return;
    const route=routeNav.getBoundingClientRect();
    const pageY=Math.max(0,Math.min(max,window.scrollY));
    const point=(link,target)=>({
      x:Math.max(0,Math.min(max,target.getBoundingClientRect().top+window.scrollY-threshold)),
      y:link.getBoundingClientRect().top+link.getBoundingClientRect().height/2-route.top
    });
    const first=point(groups[0].main,groups[0].target);
    const last=point(groups[groups.length-1].main,groups[groups.length-1].target);
    const points=[{x:0,y:first.y}];
    function add(link,target){
      if(!target)return;
      const p=point(link,target), prior=points[points.length-1];
      if(p.x>prior.x+0.1&&p.x<max-0.1&&p.y>prior.y)points.push(p);
    }
    for(const group of groups){
      add(group.main,group.target);
      for(const child of group.children){
        if(child.project&&child.project!==projectFilter)continue;
        if(child.publication&&child.publication!==pubFilter)continue;
        add(child.link,child.target);
      }
    }
    // Use the road's last visible junction as the bottom endpoint. Contact
    // may begin before the bottom, so its anchor is deliberately mapped to
    // the end of the page rather than stopping the vehicle early.
    if(points.length>1&&points[points.length-1].y>=last.y-0.1)points.pop();
    points.push({x:max,y:last.y});
    let y=first.y;
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      if(pageY<=b.x||i===points.length-1){
        const t=b.x>a.x?Math.max(0,Math.min(1,(pageY-a.x)/(b.x-a.x))):0;
        y=a.y+(b.y-a.y)*t;
        break;
      }
    }
    routeNav.style.setProperty("--route-marker-y",y.toFixed(3)+"px");
    routeNav.style.setProperty("--route-distance",Math.max(0,y-8).toFixed(3)+"px");
    routeNav.classList.add("has-location");
    // Keep the location marker inside the rail while document scrolling.
    // Independent user scrolling of the rail is not overridden.
    if(follow){
      const area=scrollBox.getBoundingClientRect(), markerTop=route.top+y;
      const pad=30;
      if(markerTop<area.top+pad)scrollBox.scrollTop+=markerTop-area.top-pad;
      else if(markerTop>area.bottom-pad)scrollBox.scrollTop+=markerTop-area.bottom+pad;
    }
  }
  function getActiveChild(group,threshold){
    let active=null;
    for(const child of group.children){
      if(!child.target||child.target.getBoundingClientRect().top>threshold)continue;
      if(child.project&&child.project!==projectFilter)continue;
      if(child.publication&&child.publication!==pubFilter)continue;
      active=child;
    }
    return active;
  }
  function syncRoadmap(){
    const header=qs(".site-header");
    const threshold=(header?header.getBoundingClientRect().bottom:76)+42;
    let next=groups[0];
    for(const group of groups){
      if(group.target&&group.target.getBoundingClientRect().top<=threshold)next=group;
    }
    const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    if(max>0&&window.scrollY>=max-20)next=groups[groups.length-1];
    const changed=next!==activeGroup;
    if(changed){
      activeGroup=next;
      const activeIndex=groups.indexOf(activeGroup);
      groups.forEach((group,index)=>{
        group.el.classList.toggle("is-current",index===activeIndex);
        group.el.classList.toggle("is-passed",index<activeIndex);
      });
      qs("#roadmap-launch-current").textContent=next.main.textContent.trim();
    }
    const child=getActiveChild(activeGroup,threshold);
    const nextLink=child?child.link:activeGroup.main;
    if(nextLink!==currentLink||changed){
      if(currentLink)currentLink.removeAttribute("aria-current");
      currentLink=nextLink;
      currentLink.setAttribute("aria-current","location");
    }
    const followedScroll=lastPageScroll===null||window.scrollY!==lastPageScroll;
    syncRouteMarker(threshold,max,followedScroll);
    lastPageScroll=window.scrollY;
  }
  function schedule(){
    if(updatePending)return;
    updatePending=true;
    requestAnimationFrame(()=>{updatePending=false;syncRoadmap();});
  }

  function closePanel(restoreFocus=false){
    document.documentElement.classList.remove("roadmap-open");
    panel.removeAttribute("role");panel.removeAttribute("aria-modal");
    launch.setAttribute("aria-expanded","false");backdrop.hidden=true;
    if(restoreFocus&&!desktop.matches)launch.focus({preventScroll:true});
  }
  function openPanel(){
    if(desktop.matches)return;
    document.documentElement.classList.add("roadmap-open");backdrop.hidden=false;
    panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");
    launch.setAttribute("aria-expanded","true");
    lastPageScroll=null;syncRoadmap();
    (currentLink||closeButton).focus({preventScroll:true});
  }
  launch.addEventListener("click",openPanel);
  closeButton.addEventListener("click",()=>closePanel(true));
  backdrop.addEventListener("click",()=>closePanel(true));
  desktop.addEventListener("change",()=>{closePanel(false);schedule();});
  document.addEventListener("keydown",event=>{
    if(!document.documentElement.classList.contains("roadmap-open"))return;
    if(event.key==="Escape"){event.preventDefault();closePanel(true);return;}
    if(event.key!=="Tab")return;
    const focusable=qsa("a,button",panel).filter(el=>el.getClientRects().length>0);
    if(!focusable.length)return;
    if(event.shiftKey&&document.activeElement===focusable[0]){event.preventDefault();focusable[focusable.length-1].focus();}
    else if(!event.shiftKey&&document.activeElement===focusable[focusable.length-1]){event.preventDefault();focusable[0].focus();}
  });

  panel.addEventListener("click",event=>{
    const a=event.target.closest("a[href^='#']");
    if(!a||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.button!==0)return;
    const target=document.getElementById(a.hash.slice(1));
    if(!target)return;
    event.preventDefault();
    if(a.dataset.roadmapProject){
      const filter=qs("button[data-filter='"+a.dataset.roadmapProject+"']");
      if(filter)filter.click();
    }
    if(a.dataset.roadmapPublication){
      const search=qs("#publication-search");
      search.value="";
      const filter=qs("button[data-publication='"+a.dataset.roadmapPublication+"']");
      if(filter)filter.click();
    }
    const wasOpen=document.documentElement.classList.contains("roadmap-open");
    closePanel(false);
    if(wasOpen){target.setAttribute("tabindex","-1");target.focus({preventScroll:true});}
    if(location.hash!==a.hash)history.pushState(null,"",a.hash);
    target.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    schedule();
  });
  // Update the active exit when content filters are used within the main page as well.
  qsa("button[data-filter],button[data-publication]").forEach(button=>button.addEventListener("click",schedule));
  qs("#publication-search").addEventListener("input",schedule);
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  window.addEventListener("hashchange",schedule);
  window.addEventListener("load",schedule);
  if("ResizeObserver" in window)new ResizeObserver(schedule).observe(qs("main"));
  syncRoadmap();
})();
