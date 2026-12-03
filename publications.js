
// The homepage groups papers by topic, in this order.
const publicationTopics = [
  { id: "homogenization", title: "Quantitative homogenization" },
  { id: "unique-continuation", title: "Discrete unique continuation" },
  { id: "sandpile", title: "Abelian sandpile" },
  { id: "memory", title: "Random walks with memory" },
  { id: "idla", title: "Internal DLA and divisible sandpile" },
  { id: "fpp", title: "First-passage percolation" },
  { id: "pareto", title: "Pareto peeling" },
  { id: "mixing", title: "Mixing by incompressible flows" }
];

const publications = [
  {
    id: "superexponential-mixing-shears-rotations",
    topic: "mixing",
    posted: "2026-12-02",
    thumbnail: "images/superexponential_mixing.png",
    altText: "A shift of the right half of a column down by half a period, followed by quarter turns of its squares, which halves the period of the stripes.",
    title: "Superexponential mixing with shears and rotations",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "William Cooperman", url: "https://cprmn.org/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2612.03858" },
      { type: "Lean", url: "https://github.com/nitromannitol/Bressan-Mixing" }
    ],
    abstract: 'We construct an incompressible flow on the torus that mixes superexponentially fast in the L<sup>1</sup> norm of the velocity gradient. This answers a question of <a href="https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/c/168431/files/2023/07/prize1.pdf">Alberto Bressan</a>, who conjectured an exponential bound.',
    year: 2026
  },
  {
    id: "stationary-harmonic-functions-constant",
    topic: "unique-continuation",
    posted: "2026-11-29",
    thumbnail: "images/stationary_harmonic.png",
    altText: "The regions where the harmonic function sin x sinh y is above t (orange) and below -t (purple), meeting at two saddle points.",
    title: "Stationary harmonic functions on lattices are constant",
    authors: [
      { name: "Ahmed Bou-Rabee" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2611.39828" },
      { type: "Lean", url: "https://github.com/nitromannitol/stationary-harmonic-lean" }
    ],
    abstract: 'A random harmonic function on Z<sup>d</sup> whose law is invariant under translations is constant if it has a finite mean, by an exercise on conditional expectations. In their work on the divisible sandpile, <a href="https://doi.org/10.1007/s00023-015-0433-x">Lionel Levine, Mathav Murugan, Yuval Peres, and Baris Evren Ugurcan</a> asked whether this holds in general. On Z<sup>2</sup> it does, by the theorems of <a href="https://doi.org/10.1215/00127094-2021-0037">Lev Buhovsky, Alexander Logunov, Eugenia Malinnikova, and Mikhail Sodin</a> and of <a href="https://arxiv.org/abs/2309.13728">William Cooperman, Shirshendu Ganguly, and myself</a>, but the question was open in higher dimensions. I prove that the answer is yes in every dimension, with no moment assumption. The proof reduces the problem to a deterministic estimate: a harmonic function that crosses the interval (&minus;1, 1) along a positive fraction of the edges of a box is exponentially large on a positive fraction of a larger box. It combines the large-scale analyticity of <a href="https://doi.org/10.1002/cpa.21958">Scott Armstrong, Tuomo Kuusi, and Charles Smart</a> with a discrete Remez inequality, and it extends to periodic networks. For uniformly elliptic conductances the answer depends on the dimension: stationary harmonic functions are constant on Z<sup>2</sup>, but not in dimensions three and higher, even when the conductances and the function are jointly stationary.',
    year: 2026
  },
  {
    id: "fpp-rotationally-invariant-variance",
    topic: "fpp",
    posted: "2026-10-30",
    thumbnail: "images/first_passage_percolation.png",
    thumbnailAnimation: "first-passage-percolation",
    altText: "The ball of a random planar metric growing from the origin, with the geodesics from the origin merging into a tree.",
    title: "Fluctuation bounds for rotationally invariant first-passage percolation",
    authors: [
      { name: "Scott Armstrong", url: "https://www.scottnarmstrong.com" },
      { name: "Ahmed Bou-Rabee" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2610.42124" },
      { type: "Lean", url: "https://github.com/nitromannitol/FPP-variance" }
    ],
    abstract: 'First-passage percolation measures distances by integrating a random density along paths. In the rotationally invariant version on R<sup>d</sup>, the density is a function of smoothed white noise, so its law does not change under rotations and translations. <a href="https://doi.org/10.1214/aoap/1177005426">Harry Kesten</a> asked whether, for first-passage percolation on the lattice, the variance of the distance T<sub>n</sub> between two points at distance n is at most n<sup>1&minus;&epsilon;</sup>. <a href="https://arxiv.org/abs/2604.01214">Riddhipratim Basu, Vladas Sidoravicius, and Allan Sly</a> proved such a bound for rotationally invariant models in the plane. We prove it in every dimension d &ge; 2, with exponential tails on the scale n<sup>(1&minus;&epsilon;)/2</sup>. Like theirs, our proof is an induction on scales, but in place of their proof that the geodesic is chaotic, we use the averaging argument of <a href="https://arxiv.org/abs/math/0203262">Itai Benjamini, Gil Kalai, and Oded Schramm</a> together with an inequality of <a href="https://arxiv.org/abs/math/0609730">Michel Bena&iuml;m and Rapha&euml;l Rossignol</a>. In a <a href="https://github.com/nitromannitol/FPP-variance/blob/main/papers/CurvatureVariance.pdf">companion paper</a>, we prove the same bound on Z<sup>d</sup> in every direction in which the limit shape has nondegenerate curvature. No distribution of the edge weights is yet known to satisfy this condition, and it would be particularly interesting to find one.',
    year: 2026
  },
  {
    id: "sandpile-avalanches-finite",
    topic: "sandpile",
    posted: "2026-10-09",
    thumbnail: "images/sandpile_avalanche.png",
    thumbnailAnimation: "sandpile-avalanche",
    altText: "The burning tree of a stationary planar sandpile, the avalanche from one added grain run wave by wave, then the tree paths joining the marked sites, the past of their common ancestor, and the edges counted by L.",
    title: "Sandpile avalanches in two dimensions are finite",
    authors: [
      { name: "Ahmed Bou-Rabee" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2610.13940" },
      { type: "Slides", url: "talks/sandpile_avalanches_slides.pdf" },
      { type: "Lean", url: "https://github.com/nitromannitol/finite-avalanche" }
    ],
    abstract: 'In the abelian sandpile on Z<sup>d</sup>, a site with at least 2d grains topples by sending one grain to each neighbor. <a href="https://doi.org/10.1007/s00220-004-1080-0">Athreya and J&aacute;rai</a> constructed the stationary state on Z<sup>d</sup> as the limit of the stationary distributions of finite boxes, and asked whether adding one grain at the origin almost surely causes only finitely many topplings. By a formula of Dhar, when a grain is added at the origin of a sandpile in the stationary distribution of a box, the expected number of topplings at a site x is proportional to the Green function G(0, x) of simple random walk in the box. As the box grows, this Green function stays bounded when d &ge; 3, where <a href="https://arxiv.org/abs/math/0408060">J&aacute;rai and Redig</a> proved that avalanches are almost surely finite, and grows logarithmically when d = 2, where <a href="https://arxiv.org/abs/1602.06475">Bhupatiraju, Hanson, and J&aacute;rai</a> showed that the expected radius of an avalanche is infinite. I prove that avalanches on Z<sup>2</sup> are nevertheless almost surely finite: the probability that an avalanche reaches distance R is at most a constant times a negative power of log R. <a href="https://doi.org/10.1016/0378-4371(94)90188-0">Physicists</a> studied avalanches by splitting them into waves: while the origin is unstable, topple the origin once and then stabilize the other sites, treating the origin as a sink; the sites that topple form a wave. I count only the waves that a large avalanche must contain, and bound their expected number by an expectation over the uniform spanning tree of the box.',
    year: 2026
  },
  {
    id: "subdiffusive-log-correlated-potential",
    topic: "homogenization",
    posted: "2026-10-08",
    thumbnail: "images/log_correlated_potential.png",
    thumbnailAnimation: "log-correlated-potential",
    altText: "A Brownian particle drifting up the gradient of a log-correlated potential: it lingers in regions of high density and hops between them.",
    title: "Anomalous scaling limit of a Brownian particle in a log-correlated potential",
    authors: [
      { name: "Scott Armstrong", url: "https://www.scottnarmstrong.com" },
      { name: "Ahmed Bou-Rabee" },
      { name: "Tuomo Kuusi", url: "https://sites.google.com/site/tuomokuusimath/home" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2610.12335" },
      { type: "Lean", url: "https://github.com/nitromannitol/subdiffusive-process" }
    ],
    abstract: 'A Brownian particle whose drift is the gradient of a random potential is pushed toward high values of the potential and must cross barriers to travel. If the potential is bounded, stationary, and has rapidly decaying correlations, the particle behaves like a Brownian motion on large scales. In the log-correlated potential we study, independent fluctuations of equal strength occur at every length scale, so their effects accumulate and the effective diffusivity tends to zero. <a href="https://doi.org/10.1051/jphys:019870048090144500">Physicists predicted</a> in the 1980s that the particle is then subdiffusive, with an exponent that depends continuously on the strength of the disorder, and <a href="https://arxiv.org/abs/1712.09972">Biskup</a> asked whether the diffusion driven by the gradient of a smoothed planar Gaussian free field has a scaling limit. We prove that, at weak disorder and in every dimension d &ge; 2, the particle has a unique scaling limit. Its path law is singular with respect to every mixture of Brownian motions, and its reversible measure is Gaussian multiplicative chaos when the potential is Gaussian. The proof uses a renormalization group induction: at each scale, the elliptic operator is close to a Laplacian whose diffusivity is bounded above and below by negative powers of the scale. In dimension two the diffusivity is exactly a power of the scale, with the exponent physicists predicted. To show that the limit is unique, we adapt arguments used for the uniqueness of Liouville quantum gravity metrics. The induction follows our work on <a href="https://arxiv.org/abs/2601.22142">superdiffusion in self-similar random incompressible flows</a>, where the effective diffusivity increases with the scale instead.',
    year: 2026
  },
  {
    id: "centrally-excited-random-walk",
    topic: "memory",
    posted: "2026-10-07",
    thumbnail: "images/centrally_excited_walk.png",
    thumbnailAnimation: "centrally-excited-walk",
    altText: "The sites visited by a centrally excited random walk, rescaled by the predicted radius, filling out a disk; colour shows when each site was first visited.",
    title: "Limit shapes for centrally excited walks",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Tuan-Minh Nguyen", url: "https://www.monash.edu/science/schools/school-of-mathematics/Our-People/staff/minh-nguyen" },
      { name: "Yuval Peres", url: "https://yuvalperes.com/" },
      { name: "Arvind Singh", url: "https://www.cmap.polytechnique.fr/~arvind.singh/" }
    ],
    status: "submitted",
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2610.10162" },
      { type: "Lean", url: "https://github.com/nitromannitol/Centrally-Excited-Random-Walk" }
    ],
    abstract: 'A centrally excited random walk on Z<sup>d</sup> moves like simple random walk, except that its first step from each site other than the origin has a drift of fixed size toward it. <a href="https://doi.org/10.4171/OWR/2007/27">Kozma (2007)</a> conjectured that after n steps the visited set approximates a ball with radius of order n<sup>1/(d+1)</sup>. We prove this in every dimension d &ge; 2 and show that the rescaled local times converge uniformly to a cone, which is the potential generated by the drift on a ball. The same argument shows that, when the drift is opposite to a subgradient of a norm, the visited set approximates the ball of that norm. In the plane, the outer and inner radii of the visited set differ by at most n<sup>1/6</sup> times a power of log n, and the exponent 1/6 cannot be lowered.',
    year: 2026
  },
  {
    id: "manhattan-lattice-transient",
    topic: "memory",
    posted: "2026-09-07",
    title: "The randomly oriented Manhattan lattice in 2D is transient",
    bibtexTitle: "The randomly oriented {M}anhattan lattice in {2D} is transient",
    thumbnail: "images/manhattan_lattice.svg",
    thumbnailAnimation: "manhattan-lattice",
    altText: "A walker follows randomly oriented horizontal and vertical lines and drifts away from its starting point.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Yuval Peres", url: "https://yuvalperes.com/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2609.07621" },
      { type: "Lean", url: "https://github.com/nitromannitol/Manhattan-Transience" }
    ],
    abstract: 'Independently orient each horizontal and vertical line of Z<sup>2</sup> by a fair coin. A walker chooses one of the two lines through its current position with equal probability and takes one step in the direction of that line. <a href="https://doi.org/10.1016/0167-2789(89)90207-8">Redner (1989)</a> introduced this walk as a model of transport in an isotropic random velocity field and predicted that its root-mean-square displacement grows like n<sup>2/3</sup>. We prove that the walk is transient almost surely. The proof is a short variational argument.',
    year: 2026
  },
  {
    id: "orrw-range-exponent",
    topic: "memory",
    posted: "2026-09-07",
    title: "Once-reinforced random walk on Z<sup>d</sup> has range exponent at least d/(d+1)",
    bibtexTitle: "Once-reinforced random walk on {$\\mathbb{Z}^d$} has range exponent at least $d/(d+1)$",
    thumbnail: "images/orrw_range.svg",
    thumbnailAnimation: "orrw-range",
    altText: "A once-reinforced walk retraces the trail it has already made, and its range grows slowly.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Yuval Peres", url: "https://yuvalperes.com/" }
    ],
    status: "submitted",
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2610.00090" },
      { type: "Lean", url: "https://github.com/nitromannitol/ORRW-Lower-Bound" }
    ],
    abstract: 'In once-reinforced random walk, every edge starts with weight one and is assigned weight &beta; &ge; 1 after its first crossing. At each step the walker chooses an incident edge with probability proportional to its weight. Davis (1990) introduced the model on Z. For sufficiently large reinforcement &beta;, the expected range in the first n steps is predicted to have order n<sup>d/(d+1)</sup> on Z<sup>d</sup>. We prove this prediction as a lower bound in every dimension d &ge; 2 and for every reinforcement parameter &beta;.',
    year: 2026
  },
  {
    id: "sharpness-critical-scaling-parking",
    topic: "idla",
    posted: "2026-09-02",
    title: "Sharpness and critical scaling of parking",
    thumbnail: "images/parking.svg",
    thumbnailAnimation: "parking",
    altText: "Cars performing square-lattice random walks and occupying distinct free parking spots.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Christoforos Panagiotis", url: "https://sites.google.com/view/christoforos-panagiotis/" }
    ],
    status: "submitted",
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2609.02820" },
      { type: "Gallery", url: "gallery/#parking" },
      { type: "Lean", url: "https://github.com/nitromannitol/Parking-Sharpness" }
    ],
    abstract: 'In the parking model, each site of the d-dimensional lattice independently starts with one car with probability p or one parking spot with probability 1&minus;p. Cars move according to independent discrete-time simple random walks and park at the first spot they find free. We prove that in the critical regime p = 1/2, the expected number of visits to a site in n rounds is of order n<sup>(4&minus;d)/4</sup> for d &le; 3 and log n for d &ge; 4. We also prove that in the subcritical regime p &isin; (0, 1/2), the parking-time tail is bounded above and below by stretched exponentials with exponent d/(d+2). As p &uarr; 1/2, we also determine the divergence of the expected total number of visits to a site: its order is (1&minus;2p)<sup>&minus;3</sup>, (1&minus;2p)<sup>&minus;1</sup> and (1&minus;2p)<sup>&minus;1/3</sup> in dimensions one, two and three, respectively, and log(1/(1&minus;2p)) in dimensions four and higher. Our proof uses a representation of the parking process as the divisible sandpile of <a href="https://doi.org/10.1007/s11118-008-9104-6">Levine and Peres</a> plus a martingale-type term. These results answer questions posed by <a href="https://doi.org/10.1214/18-AAP1443">Damron, Gravner, Junge, Lyu and Sivakoff</a>.',
    year: 2026
  },
  {
    id: "quantitative-explosion-percolation-divisible-sandpile",
    topic: "idla",
    posted: "2026-09-02",
    title: "Quantitative explosion and percolation of the divisible sandpile",
    thumbnail: "images/divisible_percolation.svg",
    thumbnailAnimation: "divisible-percolation",
    altText: "Parallel divisible-sandpile topplings joining into a percolating nearest-neighbor component near critical density.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Christoforos Panagiotis", url: "https://sites.google.com/view/christoforos-panagiotis/" }
    ],
    status: "submitted",
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2609.02829" },
      { type: "Gallery", url: "gallery/#divisible-percolation" },
      { type: "Lean", url: "https://github.com/nitromannitol/Divisible-Sandpile-Percolation" }
    ],
    abstract: 'The divisible sandpile on Z<sup>d</sup> starts from i.i.d. masses at each site, and, in each discrete time step, a site with mass above one keeps one unit and sends the excess equally to its neighbors. <a href="https://doi.org/10.1007/s00023-015-0433-x">Levine, Murugan, Peres and Ugurcan</a> showed that at mean one this process explodes, with every site emitting infinite mass. We show that the mass emitted from a site by time t is of order t<sup>(4&minus;d)/4</sup> for d &le; 3, of order log t for d = 4, and a tail-dependent, divergent rate for d &ge; 5. We further show that the mass emitted, after diffusive rescaling, converges to a Brownian optimal-stopping value for d &le; 3 and to tail-dependent, weighted membrane fields for d &ge; 5, while at the critical dimension d = 4, after superdiffusive rescaling, it converges to the membrane model. Using these estimates, we prove that, for every d &ge; 2, the set of sites that topple contains an infinite component at some mean below one, hence it has a non-trivial percolation phase transition. This answers a variant of a question of <a href="https://doi.org/10.1214/08-AOP415">Fey, Meester and Redig</a>. The proof adapts ideas from the theory of level-set percolation of strongly correlated Gaussian fields.',
    year: 2026
  },
  {
    id: "eulerian-walkers",
    topic: "memory",
    posted: "2026-08-24",
    title: "Eulerian walkers on Z<sup>2</sup> have range exponent 2/3",
    bibtexTitle: "Eulerian walkers on {$\\mathbb{Z}^2$} have range exponent 2/3",
    thumbnail: "images/eulerian_walkers.png",
    thumbnailAnimation: "rotor-walk",
    altText: "An Eulerian walker rotates lattice arrows and traverses a range colored by circuit.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Yuval Peres", url: "https://yuvalperes.com/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2608.23545" },
      { type: "Slides", url: "talks/eulerian_walkers_slides.pdf" },
      { type: "Lean", url: "https://github.com/nitromannitol/rotor-23" }
    ],
    abstract: 'In the Eulerian walker model (also known as rotor walk), each site of the square lattice begins with an arrow pointing to one of its four neighbors. A walker that starts at the origin repeatedly turns the arrow at its current site clockwise by 90&deg; and steps in the new direction. <a href="https://arxiv.org/abs/cond-mat/9611019">Priezzhev, Dhar, Dhar, and Krishnamurthy (1996)</a> introduced this as a model of self-organized criticality and conjectured that, for independent uniform initial directions, the region explored in the first t steps has radius of order t<sup>1/3</sup>. We establish this conjecture and further show that the walker visits every lattice site infinitely often, and that the region it has visited by time t, rescaled by t<sup>1/3</sup>, converges to a convex body.',
    year: 2026
  },
  {
    id: "einstein-relation",
    topic: "homogenization",
    posted: "2026-05-25",
    title: "Quantitative Einstein relation for reversible diffusions in a random environment",
    thumbnail: "gallery/plates/p-einstein-thumbnail.svg",
    thumbnailAnimation: "einstein-relation",
    altText: "Paired diffusion histories: time runs left to right, with blue unforced paths and gold paths under a small constant force.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Ruizhe Xu", url: "https://arxiv.org/search/?query=%22Ruizhe+Xu%22&searchtype=author&abstracts=show&order=-announced_date_first&size=50" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2605.26082" },
      { type: "Lean", url: "https://github.com/nitromannitol/einstein-relation-lean" }
    ],
    abstract: 'A Brownian particle in a random environment, when pushed by a small constant force, acquires a deterministic asymptotic velocity. The <a href="https://en.wikipedia.org/wiki/Einstein_relation_(kinetic_theory)">Einstein relation</a> predicts that the velocity-to-force ratio converges to the diffusivity of the unforced particle as the force vanishes &mdash; equating the particle\'s linear response to its equilibrium fluctuations. This is one of the most basic instances of the <a href="https://en.wikipedia.org/wiki/Fluctuation-dissipation_theorem">fluctuation&ndash;dissipation principle</a> in statistical physics. For reversible diffusions in stationary random environments, <a href="https://arxiv.org/abs/1005.5665">Gantert, Mathieu, and Piatnitski</a> proved this identity as a qualitative limit. We prove a quantitative version: the mobility error decays as an explicit power of the force magnitude &lambda;, in a quenched sense. The key observation is that under a force of magnitude &lambda;, the drift &lambda;t and the diffusive spread &radic;t balance at spatial scale &lambda;<sup>-1</sup>; at this scale the problem becomes one of <a href="https://arxiv.org/abs/2210.06488">quantitative homogenization</a>. Our rate is not expected to be optimal: we conjecture that the sharp rate is &lambda; in d &ge; 3 and &lambda;&radic;(log(1/&lambda;)) in d = 2, reflecting the <a href="https://arxiv.org/abs/1705.05300">growth of the corrector</a> in the two regimes. It would be particularly interesting to prove this conjecture, which we expect will require understanding how the steady state of the environment seen from the particle expands to second order in &lambda;.',
    year: 2026
  },
  {
    id: "critical-long-range-rcm",
    topic: "homogenization",
    posted: "2026-04-22",
    title: "Quantitative homogenization for the critical long-range random conductance model",
    thumbnail: "images/critical_long_range_rw.png",
    thumbnailAnimation: "long-range-walk",
    altText: "A critical long-range random walk combining local motion with occasional long jumps.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Paul Dario", url: "https://pauldario.pages.math.cnrs.fr/webpage-of-paul-dario/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2604.21143" },
      { type: "Lean", url: "https://github.com/nitromannitol/critical-long-range-conductance" }
    ],
    abstract: 'Consider a random walk on Z<sup>d</sup> that jumps from x to y at rate a(x,y) |x-y|<sup>-(d+&alpha;)</sup>, where the conductances a(x,y) are i.i.d. and uniformly elliptic. The exponent &alpha; controls the large-scale behavior: for &alpha; &lt; 2, <a href="https://arxiv.org/abs/1805.04344">the walk converges to an &alpha;-stable process</a>; for &alpha; &gt; 2, <a href="https://arxiv.org/abs/2004.01971">it converges to Brownian motion</a> under the usual diffusive scaling. At the critical exponent &alpha; = 2 the second moment of the jump kernel diverges logarithmically, and the walk sits between these two regimes. We prove quantitative homogenization of the associated nonlocal elliptic equation to the Laplacian at the rate 1/&radic;|log &epsilon;|, and, as a consequence, deduce quenched convergence of the random walk to Brownian motion under the anomalous &radic;(t log t) scaling. A feature of the critical regime is that the effective diffusivity is determined by the mean conductance alone, with no corrector contribution at leading order — in contrast to the classical homogenization setting. Our proof proceeds by a two-scale expansion, adapting the <a href="https://arxiv.org/abs/1705.05300">quantitative homogenization program of Armstrong, Kuusi, and Mourrat</a> to the nonlocal critical setting via a new Poincaré inequality for the critical kernel.',
    year: 2026
  },
  {
    id: "gff-idla-cylinder",
    topic: "idla",
    posted: "2026-04-22",
    title: "Gaussian fluctuations for Internal DLA on cylinders",
    thumbnail: "images/idla_cylinder.png",
    thumbnailAnimation: "idla-cylinder",
    altText: "Internal DLA growing upward from the base of a periodic cylinder.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Vittoria Silvestri", url: "https://vittoriasilvestri.wordpress.com/" },
      { name: "Ariel Yadin", url: "https://www.math.bgu.ac.il/~yadina/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2604.21142" },
      { type: "Lean", url: "https://github.com/nitromannitol/IDLA-Cylinder-GFF" }
    ],
    abstract: 'Internal DLA is a random growth model whose limit shape and fluctuations are well understood on the lattice Z<sup>d</sup> and on the cylinder Z<sub>N</sub> &times; Z. On Z<sup>d</sup>, <a href="https://arxiv.org/abs/1101.0596">David Jerison, Lionel Levine, and Scott Sheffield</a> showed that the average fluctuations converge to a variant of the Gaussian free field (GFF); in a <a href="https://arxiv.org/abs/1310.5063">companion paper</a> the same authors considered IDLA on the cylinder Z<sub>N</sub> &times; Z and proved that space-time averages of the fluctuations converge to the ordinary GFF. In this note we establish universality of the GFF limit across cylinder geometries: for any vertex-transitive base graph V<sub>N</sub> whose rescaled low spectrum converges and whose spectral gap vanishes, the average fluctuations of IDLA on V<sub>N</sub> &times; Z converge to a GFF on the corresponding half-cylinder. The prototypical case is V<sub>N</sub> = Z<sub>n</sub><sup>d</sup>, where the limit lives on T<sup>d</sup> &times; R<sub>+</sub>. Along the way we present an improved maximal-fluctuation bound, which is of independent interest and which implies a shape theorem for IDLA on V<sub>N</sub> &times; Z for any vertex-transitive base. Our proof extends the martingale strategy of Jerison, Levine, and Sheffield to arbitrary vertex-transitive bases, the main new input being an Efron–Stein variance inequality that exploits the abelian property of IDLA.',
    year: 2026
  },
  {
    id: "divisible-sandpile-rwrs",
    topic: "idla",
    posted: "2026-04-15",
    title: "Divisible sandpiles via random walks in random scenery",
    thumbnail: "images/divisible_sandpile.png",
    thumbnailAnimation: "sandpile-rwrs",
    altText: "A divisible-sandpile odometer evolving over a fixed random reward field.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Yuval Peres", url: "https://yuvalperes.com/" },
      { name: "Ecaterina Sava-Huss", url: "https://www.math.tugraz.at/~sava/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2604.13968" },
      { type: "Lean", url: "https://github.com/nitromannitol/Divisible-Sandpile-RWRS" }
    ],
    abstract: 'The divisible sandpile, <a href="https://arxiv.org/abs/0704.0688">introduced by Lionel Levine and Yuval Peres</a>, is a continuous-mass version of the abelian sandpile: a vertex with mass greater than 1 distributes the excess equally among its neighbors. Starting from i.i.d. initial masses with mean &mu;, the pile either stabilizes everywhere or explodes. <a href="https://arxiv.org/abs/1501.07258">Levine, Murugan, Peres, and Ugurcan</a> proved a sharp mean-based phase transition on vertex-transitive graphs: stabilization when &mu; &lt; 1, explosion when &mu; &gt; 1, and explosion at &mu; = 1 when the variance is positive and finite. A key ingredient in their proof is that toppling conserves the mean mass on transitive graphs. This conservation fails on general graphs, and, surprisingly, a single heavy-tailed fluctuation can drive explosion even when &mu; &lt; 1. In this paper, we extend their phase transition to all infinite bounded-degree graphs, and show that our conditions are nearly sharp. Instead of conservation of mass, we recast stabilization as an optimal stopping problem for random walk in random scenery. Along the way, we strengthen the critical case on Z<sup>d</sup>: at &mu; = 1, explosion holds whenever the centered law is symmetric and nonzero, with no finite-variance hypothesis.',
    year: 2026
  },
  {
  id: "algebraic-sd",
  topic: "homogenization",
  posted: "2026-01-29",
  title: "Superdiffusion and anomalous regularization in self-similar random incompressible flows",
  thumbnail: "images/algebraic-sd.png",
  thumbnailAnimation: "algebraic-superdiffusion",
  altText: "A jagged Brownian path wandering through a finite random incompressible flow with several spatial scales.",
  authors: [
      { name: "Scott Armstrong", url: "https://www.scottnarmstrong.com" },
      { name: "Ahmed Bou-Rabee" },
      { name: "Tuomo Kuusi", url: "https://sites.google.com/site/tuomokuusimath/home" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2601.22142" },
      { type: "Blog", url: "https://www.scottnarmstrong.com/2026/01/superdiffusivity-anomalous-regularization/" },
      { type: "Lean", url: "https://github.com/scottnarmstrong/Superdiffusion" }
    ],
abstract: 'A Brownian particle advected by an incompressible random drift undergoes enhanced diffusion. When the drift has long-range correlations—specifically, when the stream matrix has positive Hurst exponent γ > 0—physicists <a href="references/sdphys1.pdf">predicted</a> <a href="references/sdphys2.pdf">since</a> <a href="references/sdphys3.pdf">the</a> <a href="references/sdphys4.pdf">1980s</a> that the particle should be superdiffusive, with mean squared displacement growing like t<sup>2/(2-γ)</sup>. We prove this prediction in the perturbative regime γ ≪ 1. In <a href="https://arxiv.org/abs/2404.01115">previous work</a>, we treated the critical case γ = 0 and proved convergence to Brownian motion under superdiffusive scaling; here the power-law growth is too fast for Gaussian behavior, and we show the particle has tails inconsistent with any Brownian limit. We also prove anomalous regularization: solutions of the associated elliptic equation are Hölder continuous with exponent 1 - Cγ<sup>1/2</sup>, uniformly in the molecular diffusivity. See this <a href="https://www.scottnarmstrong.com/2026/01/superdiffusivity-anomalous-regularization/">blog post</a> for more.', 
  year: 2026
 },
  {
    id: "random-walk-sphere-packings",
    topic: "homogenization",
    posted: "2024-05-19",
    title: "Random walk on sphere packings and Delaunay triangulations in arbitrary dimension",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Ewain Gwynne", url: "https://math.uchicago.edu/~ewain/" }
    ],
    journal: "Proceedings of the London Mathematical Society",
    volume: "131(3)",
    pages: "e70084",
    links: [
      { type: "Journal", url: "https://doi.org/10.1112/plms.70084" },
      { type: "arXiv", url: "https://arxiv.org/abs/2405.11673" },
      { type: "Lean", url: "https://github.com/nitromannitol/Random-Walk-On-Sphere-Packings" }
    ],
abstract: 'Random walks on graphs approximating Euclidean space are known to converge to Brownian motion. We introduce a family of graphs, orthogonal tiling graphs, flexible enough to approximate irregular manifolds in arbitrary dimension, for which we prove that the trace of random walk converges to the trace of Brownian motion. This family includes Voronoi tessellations of Gaussian multiplicative chaos in arbitrary dimension, and so our result implies a higher-dimensional generalization of <a href="https://arxiv.org/abs/1807.07511">Gwynne, Miller, and Sheffield (2022)</a>. Our proof proceeds by showing convergence of a finite volume scheme that induces a non-uniformly elliptic operator on the graph. One of our main contributions is an L<sup>2</sup>-L<sup>∞</sup> estimate for this operator. In the special case of 2D, our method also leads to a short proof of <a href="https://arxiv.org/abs/1906.01613">Gurel-Gurevich, Jerison, and Nachmias (2020)</a>, which in turn generalized earlier work by <a href="references/dubjeko1999.pdf">Dubejko (1999)</a>, <a href="https://arxiv.org/abs/0810.2188">Chelkak-Smirnov (2011)</a>, <a href="https://arxiv.org/abs/1110.6737">Skopenkov (2013)</a>, and <a href="https://arxiv.org/abs/1511.01209">Werness (2015)</a>. Orthogonal tiling graphs in 2D include isoradial graphs, which were used by <a href="https://arxiv.org/abs/0910.2045">Chelkak and Smirnov (2012)</a> to establish the universality of critical Ising models. We believe orthogonal tiling graphs could help in studying this model and others in d > 2.',
    thumbnail: "images/rw_sphere_packing.png",
    thumbnailAnimation: "sphere-packing",
    altText: "A conductance-weighted random walk on an irregular planar orthogonal tiling.",
    year: 2025
  },
  {
    id: "superdiffusive-clt-brownian-particle",
    topic: "homogenization",
    posted: "2024-04-01",
    title: "Superdiffusive central limit theorem for a Brownian particle in a critically-correlated incompressible random drift",
    authors: [
      { name: "Scott Armstrong", url: "https://www.scottnarmstrong.com" },
      { name: "Ahmed Bou-Rabee" },
      { name: "Tuomo Kuusi", url: "https://sites.google.com/site/tuomokuusimath/home" }
    ],
    journal: "Inventiones mathematicae",
    links: [
      { type: "Journal", url: "https://doi.org/10.1007/s00222-026-01455-z" },
      { type: "arXiv", url: "https://arxiv.org/abs/2404.01115" },
      { type: "Quanta", url: "https://www.quantamagazine.org/new-superdiffusion-proof-probes-the-mysterious-math-of-turbulence-20250516/" },
      { type: "Blog", url: "https://www.scottnarmstrong.com/2024/04/superdiffusive-CLT/" },
      { type: "Lean", url: "https://github.com/scottnarmstrong/SuperdiffusionCLT" }

    ],
abstract: 'A Brownian particle advected by an incompressible vector field undergoes enhanced diffusion. The extent of this enhancement depends on the correlation structure of the field. Above a critical correlation threshold, the particle is superdiffusive, with mean squared displacement scaling algebraically in time (t<sup>α</sup>, α > 1). Below the threshold, diffusion is enhanced, but the particle retains the usual diffusive scaling (α = 1). In the critical case studied here, the mean squared displacement has order t√log(t), so the typical displacement is √t·(log t)<sup>1/4</sup>. More precisely, for almost every frozen environment, |log ε<sup>2</sup>|<sup>−1/4</sup> εX<sub>t/ε<sup>2</sup></sub> converges in law to √(2c<sub>*</sub><sup>1/2</sup>)W<sub>t</sub>. This rate was predicted using heuristic renormalization-group arguments beginning in the 1980s. Our proof makes the renormalization argument rigorous using stochastic homogenization and gives a quenched Brownian path limit under the critical superdiffusive scaling. See this <a href="https://www.scottnarmstrong.com/2024/04/superdiffusive-clt/">blog post</a> and <a href="https://www.quantamagazine.org/new-superdiffusion-proof-probes-the-mysterious-math-of-turbulence-20250516/">Quanta article</a> for more.',
    thumbnail: "images/sd.png",
    thumbnailAnimation: "critical-superdiffusion",
    altText: "A Brownian particle leaving a growing, irregular trail across the streamlines of a finite random incompressible flow.",
    year: 2026
  },
  {
    id: "unique-continuation-planar-graphs",
    topic: "unique-continuation",
    posted: "2023-09-24",
    title: "Unique continuation on planar graphs",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "William Cooperman", url: "https://cprmn.org/" },
      { name: "Shirshendu Ganguly", url: "https://www.stat.berkeley.edu/~sganguly/" }
    ],
  journal: "Discrete Analysis",
  volume: "2025:16",
  pages: "12 pp.",
    links: [
      { type: "Journal", url: "https://doi.org/10.19086/da.144015" },
      { type: "arXiv", url: "https://arxiv.org/abs/2309.13728" },
      { type: "Lean", url: "https://github.com/nitromannitol/Unique-Continuation-Planar" }
    ],
    abstract: 'Bounded harmonic functions are constant. However, there are non-constant harmonic functions on R<sup>d</sup> that are bounded on all but a tiny fraction of space (see, <a href="https://link.springer.com/book/10.1007/978-3-642-61983-0">[Ch 3, Problems 158-160]</a>). These functions have no immediate discrete analogue, and, it turns out, cannot exist on periodic planar graphs. We prove that for any periodic planar graph G, there exists a constant &alpha;(G) such that any discrete harmonic function which is bounded on a (1 - &alpha;(G))-density of the graph is constant. A key aspect of the argument is a new unique continuation result for periodic planar graphs. Our proof is based on the maximum principle and elementary geometric arguments. It generalizes and simplifies earlier work by <a href="https://arxiv.org/abs/1712.07902">Lev Buhovsky, Alexander Logunov, Eugenia Malinnikova, and Mikhail Sodin</a>, who established this result on the square lattice using techniques specific to that setting. The ideas in Buhovsky-Logunov-Malinnikova-Sodin were later applied by <a href="https://arxiv.org/abs/1809.09041">Charles Smart and Jian Ding</a> to establish localization near the edge for the Anderson-Bernoulli model on the square lattice.',
    thumbnail: "images/unique_continuation.png",
    thumbnailAnimation: "unique-continuation",
    altText: "A candidate nonzero component inside a planar graph ball is enclosed by a zero cycle and then disappears from the inner ball, as required by unique continuation.",
    year: 2025
  },
  {
    id: "rigidity-harmonic-functions",
    topic: "unique-continuation",
    posted: "2023-03-08",
    title: "Rigidity of harmonic functions on the supercritical percolation cluster",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "William Cooperman", url: "https://cprmn.org/" },
      { name: "Paul Dario", url: "https://pauldario.pages.math.cnrs.fr/webpage-of-paul-dario/" }
    ],
    journal: "Transactions of the American Mathematical Society",
    volume: "378(6)",
    pages: "3823-3896",
    links: [
      { type: "Journal", url: "https://doi.org/10.1090/tran/9264" },
      { type: "arXiv", url: "https://arxiv.org/abs/2303.04736" },
      { type: "Lean", url: "https://github.com/nitromannitol/Percolation-Rigidity" }
    ],
  abstract: 'H. A. Heilbronn <a href="references/heilbronn.pdf">showed</a> in 1949 that the dimension of the space of discrete harmonic polynomials on Z<sup>d</sup> coincides with that of R<sup>d</sup>. This theorem holds for any periodic lattice and was recently extended by <a href="https://arxiv.org/abs/1609.09431">Scott Armstrong and Paul Dario</a> to the supercritical percolation cluster, where their proof used the fact that, on large scales, the cluster resembles R<sup>d</sup>. However, in models such as the <a href="https://arxiv.org/abs/1109.0449?context=math">Ising model</a>, the <a href="https://arxiv.org/abs/1012.4809">abelian sandpile</a>, and <a href="https://arxiv.org/abs/1508.04284">Anderson localization</a>, small-scale changes in the graph induce qualitatively distinct global behavior. Motivated by this, we prove three theorems on the supercritical cluster that do not hold on Z<sup>d</sup>. Using quantitative homogenization, we show the absence of non-constant Lipschitz harmonic functions and the absence of non-constant integer-valued harmonic functions of at most linear growth. In dimension 2, we also show that a function harmonic outside a finite set, with integer-valued graph Laplacian and uniform decay faster than 1/|x|, must have finite support. We expect these results and our techniques will help in understanding other models on the cluster. (The final section includes many conjectures and partial results regarding the abelian sandpile on the cluster.)',
    thumbnail: "images/lipschitz-percolation-harmonic.png",
    thumbnailAnimation: "percolation-harmonic",
    altText: "The width-four resistance ladder whose growing denominators force integer-valued harmonic functions to be constant.",
    year: 2025
  },
  {
    id: "internal-dla-mated-crt-maps",
    topic: "idla",
    posted: "2022-11-09",
    title: "Internal DLA on mated-CRT maps",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Ewain Gwynne", url: "https://math.uchicago.edu/~ewain/" }
    ],
    journal: "Annals of Probability",
    volume: "52(6)",
    pages: "2173-2237",
    links: [
      { type: "Journal", url: "https://doi.org/10.1214/24-AOP1693" },
      { type: "arXiv", url: "https://arxiv.org/abs/2211.04891" }
    ],
    abstract: 'We prove the convergence of internal diffusion limited aggregation on a family of random planar maps, mated-CRT maps, to the LQG harmonic balls constructed in <a href="https://arxiv.org/abs/2208.11795">our previous work</a>. The proof combines an idea of <a href="https://arxiv.org/abs/1111.0486">Hugo Duminil-Copin, Cyrille Lucas, Ariel Yadin, and Amir Yehudayoff</a> together with inputs from LQG theory. Mated-CRT maps are currently the only random planar maps for which the <a href="https://arxiv.org/abs/2003.10320">convergence of random walk to Liouville Brownian motion</a> has been established, and this fact plays a crucial role in our proof. It would be particularly interesting to determine the law governing the fluctuations around the limit shape.',
    thumbnail: "images/idla_matedcrt.png",
    thumbnailAnimation: "mated-crt-idla",
    altText: "Internal DLA cells settling from the root of a mated-CRT map and forming an LQG harmonic ball.",
    year: 2024
  },
  {
    id: "harmonic-balls-liouville-quantum-gravity",
    topic: "idla",
    posted: "2022-08-24",
    title: "Harmonic balls in Liouville quantum gravity",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Ewain Gwynne", url: "https://math.uchicago.edu/~ewain/" }
    ],
      journal: "Proceedings of the London Mathematical Society", 
      volume: "130(1)",
      pages: "e70018",
      year: 2025,
    links: [
      { type: "Journal", url: "https://doi.org/10.1112/plms.70018" },
      { type: "arXiv", url: "https://arxiv.org/abs/2208.11795" },
      { type: "Lean", url: "https://github.com/nitromannitol/Harmonic-Balls-LQG" }
    ],
    abstract: 'We prove the well-posedness of Hele-Shaw flow on Liouville Quantum Gravity (LQG) surfaces and then use this to construct LQG harmonic balls, domains that satisfy the mean value property on LQG surfaces. LQG harmonic balls are the conjectured scaling limit of internal diffusion-limited aggregation on random planar maps. Almost surely, for Lebesgue-almost every mass, they are neither <a href = "https://arxiv.org/abs/2109.01252">LQG metric balls</a> nor Lipschitz domains; for every mass, the boundaries of their complementary components are Jordan curves. There are many interesting properties of LQG harmonic balls to explore, such as their Hausdorff dimension and the structure of their induced geodesics.',
    thumbnail: "images/harmonic_ball.png",
    thumbnailAnimation: "harmonic-ball",
    altText: "An LQG harmonic ball evolving through a nonuniform random area field.",
  },
  {
    id: "integer-superharmonic-matrices",
    topic: "sandpile",
    posted: "2021-10-14",
    title: "Integer superharmonic matrices on the F-lattice",
    authors: [
      { name: "Ahmed Bou-Rabee" }
    ],
    journal: "Advances in Mathematics",
    volume: "436",
    pages: "109400",
    year: 2024,
    links: [
      { type: "Journal", url: "https://doi.org/10.1016/j.aim.2023.109400" },
      { type: "arXiv", url: "https://arxiv.org/abs/2110.07556" },
      { type: "Appendix", url: "manuscripts/appendix.pdf" },
      { type: "Code", url: "https://github.com/nitromannitol/f-lattice-recursion" }
    ],
abstract: 'The scaling limit of the abelian sandpile is a fully nonlinear elliptic PDE with a delicate lattice dependence. This dependence is expressed through the quadratic growths of integer-valued, lattice-superharmonic functions (see <a href="https://arxiv.org/abs/1611.00411">Section 6 of this survey</a> for an exposition). <a href="https://annals.math.princeton.edu/2017/186-1/p01">Lionel Levine, Wesley Pegden, and Charles Smart showed</a> that these functions on Z<sup>2</sup> are characterized by an Apollonian packing of the plane. While their proof was specific to Z<sup>2</sup>, with some effort it can likely be adapted to the triangular, hexagonal, and trihexagonal lattices, where the Apollonian packing is replaced by other circle packings (see these <a href="https://www.math.cmu.edu/~wes/sandgallery.html">simulations by Pegden</a>). The F-lattice presents a distinct situation: its integer superharmonic matrices are classified by a recursion through rational points on a hyperbola, and the boundary of the admissible set is a periodic arrangement of congruent overlapping circles. I conjecture that analogous periodic circle arrangements and their associated operators describe abelian-sandpile scaling limits on general periodic graphs.'
,
    thumbnail: "images/flattice.png",
    thumbnailAnimation: "f-lattice",
    altText: "Exact parent odometer patterns combining into child pairs along a highlighted branch of the modified Farey tree."
  },
  {
    id: "hamilton-jacobi-scaling-limits",
    topic: "pareto",
    posted: "2021-10-12",
    title: "Hamilton–Jacobi scaling limits of Pareto peeling in 2D",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Peter S. Morfe", url: "https://sites.google.com/view/pmorfe/home" }
    ],
    journal: "Probability Theory and Related Fields",
    volume: "188(1–2)",
    pages: "235-307",
    year: 2024,
    links: [
      { type: "Journal", url: "https://doi.org/10.1007/s00440-023-01234-4" },
      { type: "arXiv", url: "https://arxiv.org/abs/2110.06016" },
      { type: "Code", url: "https://github.com/nitromannitol/2d_pareto_peeling" }
    ],
  abstract: 'Pareto peeling is an algorithm for sorting large amounts of multivariate data. For random initial data in 2D, we prove that Pareto peeling converges, in the large sample limit, to the viscosity solution of an explicit Hamilton-Jacobi equation. This resolves a <a href="references/caldernotes.pdf">question posed by Jeff Calder</a> and complements earlier work by <a href="https://arxiv.org/abs/1805.08278">Jeff Calder and Charles Smart</a>. While some of our theorems apply in arbitrary dimension, we now think that for d > 2 the process may not always converge.',
    thumbnail: "images/pareto_peeling.png",
    thumbnailAnimation: "pareto-peeling",
    altText: "Successive Pareto fronts peeling a planar point cloud."
  },
  {
    id: "shape-theorem-exploding-sandpiles",
    topic: "sandpile",
    posted: "2021-02-08",
    title: "A shape theorem for exploding sandpiles",
    authors: [
      { name: "Ahmed Bou-Rabee" }
    ],
    journal: "Annals of Applied Probability",
    volume: "34(1A)",
    pages: "714-742",
    year: 2024,
    links: [
      { type: "Journal", url: "https://doi.org/10.1214/23-AAP1976" },
      { type: "arXiv", url: "https://arxiv.org/abs/2102.04422" },
      { type: "Notebook", url: "notebooks/exploding_sandpiles.html" },
      { type: "Lean", url: "https://github.com/nitromannitol/Exploding-Sandpiles" }
    ],
  abstract: 'Some sandpiles explode: sites topple without stopping. I prove that random, exploding sandpiles have a limit shape. The proof uses ideas from my <a href="https://arxiv.org/abs/2009.05968">dimensional reduction paper</a> to compare the dynamics of an exploding sandpile to a <a href="references/schonmann.pdf">bootstrap percolation</a> process. This project grew out of a question posed by Lionel Levine during <a href="https://math7710.wordpress.com/2020/10/13/october-13-student-research-projects/"> an online topics class he ran during the COVID pandemic.</a>',
    thumbnail: "images/exploding_pile.png",
    thumbnailAnimation: "exploding-sandpile",
    altText: "The toppled region of an exploding random sandpile expanding across the lattice."
  },
  {
    id: "dynamic-dimensional-reduction",
    topic: "sandpile",
    posted: "2020-09-13",
    title: "Dynamic dimensional reduction in the Abelian sandpile",
    authors: [
      { name: "Ahmed Bou-Rabee" }
    ],
    journal: "Communications in Mathematical Physics",
    volume: "390(2)",
    pages: "933-958",
    year: 2022,
    links: [
      { type: "Journal", url: "https://doi.org/10.1007/s00220-022-04322-z" },
      { type: "arXiv", url: "https://arxiv.org/abs/2009.05968" },
      { type: "Code", url: "https://github.com/nitromannitol/arbitrarydim_sandpiles" },
      { type: "Lean", url: "https://github.com/nitromannitol/Dynamic-Dimensional-Reduction" }
    ],
abstract: 'Dimensional reduction in sandpiles, the property that slices of higher-dimensional sandpiles correspond to lower-dimensional ones, has been conjectured since <a href="references/LKG.pdf">at least 1990</a>. I prove an exact version of this conjecture. The key insight is that dimensional reduction is closely tied to a discrete parabolic regularity of the sandpile. The proof demonstrates that the "flow" of sandpile dynamics preserves certain derivative bounds, allowing dimensional reduction to occur.',
    thumbnail: "images/dim_reduction.png",
    thumbnailAnimation: "dimensional-reduction",
    altText: "Parallel toppling on a three-dimensional sandpile whose central face has the two-dimensional firing pattern."
  },
  {
    id: "convergence-random-abelian-sandpile",
    topic: "sandpile",
    posted: "2019-09-17",
    title: "Convergence of the random Abelian sandpile",
    authors: [
      { name: "Ahmed Bou-Rabee" }
    ],
    journal: "Annals of Probability",
    volume: "49(6)",
    pages: "3168-3196",
    year: 2021,
    links: [
      { type: "Journal", url: "https://doi.org/10.1214/21-AOP1528" },
      { type: "arXiv", url: "https://arxiv.org/abs/1909.07849" },
      { type: "Lean", url: "https://github.com/nitromannitol/Random-Abelian-Sandpile" },
      { type: "Pictures", url: "https://twitter.com/sandpileofthed1" }
    ],
        abstract:"I show that the abelian sandpile, started with a random initial configuration on any periodic lattice, approximates the solution of a deterministic, fully nonlinear elliptic PDE at large scales. The PDE is implicitly identified through the ergodic theorem, using ideas from non-divergence form stochastic homogenization. Although the exact form of the PDE remains unknown, it is definitively non-universal: it depends on the fine, local structure of both the initial lattice and randomness.",
    thumbnail: "gallery/plates/random-convergence-hero.png",
    thumbnailAnimation: "random-sandpile",
    altText: "Computed stabilization of random 3 or 5 grain heights in disks of increasing radius, shown at the same macroscopic scale."
  }
];

const galleryAnchorByAnimation = {
  "first-passage-percolation": "first-passage",
  "manhattan-lattice": "manhattan-lattice",
  "orrw-range": "orrw-range",
  "centrally-excited-walk": "excited-walk",
  "sandpile-avalanche": "avalanche",
  "log-correlated-potential": "log-correlated",
  "parking": "parking",
  "divisible-percolation": "divisible-percolation",
  "rotor-walk": "rotor-walk",
  "einstein-relation": "einstein-relation",
  "long-range-walk": "long-range-walk",
  "idla-cylinder": "idla-cylinder",
  "sandpile-rwrs": "sandpile-rwrs",
  "algebraic-superdiffusion": "superdiffusion",
  "sphere-packing": "sphere-packing",
  "critical-superdiffusion": "superdiffusion",
  "unique-continuation": "unique-continuation",
  "percolation-harmonic": "percolation",
  "mated-crt-idla": "divisible",
  "harmonic-ball": "divisible",
  "f-lattice": "f-lattice",
  "pareto-peeling": "pareto-peeling",
  "exploding-sandpile": "random-sandpile",
  "dimensional-reduction": "dimensional-reduction",
  "random-sandpile": "random-sandpile"
};

publications.forEach(publication => {
  const anchor = galleryAnchorByAnimation[publication.thumbnailAnimation];
  if (!anchor || publication.links.some(link => link.type === "Gallery")) return;
  publication.links.push({ type: "Gallery", url: `gallery/#${anchor}` });
});
