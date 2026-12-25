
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
    altText: "The multiscale construction for n = 4: the lower half of the torus on the left quarter, the rows of period 1/4 on the second quarter, and the rows of period 1/16 to the right of the orange line, which moves from right to left.",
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
    altText: "The sets {h > t} (orange), {h < −t} (purple) and {|h| ≤ t} (white) for the harmonic function h(x, y) = sin x sinh y and small t > 0, near two saddle points.",
    title: "Stationary harmonic functions on lattices are constant",
    authors: [
      { name: "Ahmed Bou-Rabee" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2611.39828" },
      { type: "Lean", url: "https://github.com/nitromannitol/stationary-harmonic-lean" }
    ],
    abstract: 'A random harmonic function on Z<sup>d</sup> whose law is invariant under translations is constant if it has a finite mean, by an exercise on conditional expectations. In their work on the divisible sandpile, <a href="https://doi.org/10.1007/s00023-015-0433-x">Lionel Levine, Mathav Murugan, Yuval Peres, and Baris Evren Ugurcan</a> asked when a random harmonic function is almost surely constant. On Z<sup>2</sup>, the main theorems of <a href="https://doi.org/10.1215/00127094-2021-0037">Lev Buhovsky, Alexander Logunov, Eugenia Malinnikova, and Mikhail Sodin</a> and of <a href="https://arxiv.org/abs/2309.13728">William Cooperman, Shirshendu Ganguly, and myself</a> imply that stationary harmonic functions are constant, but it was unclear whether the same holds on Z<sup>d</sup> for d &ge; 3. We prove that they are constant in every dimension, with no moment assumption. The proof reduces the problem to a deterministic estimate: a harmonic function that crosses the interval (&minus;1, 1) along a positive fraction of the edges of a box is exponentially large on a positive fraction of a larger box. It combines the large-scale analyticity of <a href="https://doi.org/10.1002/cpa.21958">Scott Armstrong, Tuomo Kuusi, and Charles Smart</a> with the Remez inequality, and it extends to periodic networks. For uniformly elliptic conductances the answer depends on the dimension: stationary harmonic functions are constant on Z<sup>2</sup>, but not in dimensions three and higher, even when the conductances and the function are jointly stationary.',
    year: 2026
  },
  {
    id: "fpp-rotationally-invariant-variance",
    topic: "fpp",
    posted: "2026-10-30",
    thumbnail: "images/first_passage_percolation.png",
    thumbnailAnimation: "first-passage-percolation",
    altText: "The set of points within passage time t of the origin in planar rotationally invariant first-passage percolation, with the geodesics from the origin; the dashed circle has radius t/μ, where μ is the time constant.",
    title: "Fluctuation bounds for rotationally invariant first-passage percolation",
    authors: [
      { name: "Scott Armstrong", url: "https://www.scottnarmstrong.com" },
      { name: "Ahmed Bou-Rabee" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2610.42124" },
      { type: "Lean", url: "https://github.com/nitromannitol/FPP-variance" },
      { type: "Answers", label: "AI draft on the optimal fluctuations in the plane", url: "https://github.com/nitromannitol/KPZ-universality/blob/main/fpp/paper.pdf" }
    ],
    abstract: 'In continuum first-passage percolation, one measures distances in R<sup>d</sup> by integrating a random density along curves. In the rotationally invariant version, the density is obtained from Gaussian white noise by convolving it with a smooth radial function and applying a continuous function with values between two positive constants. <a href="https://doi.org/10.1214/aoap/1177005426">Harry Kesten</a> asked whether, in first-passage percolation on Z<sup>d</sup>, the variance of the passage time T<sub>n</sub> over a distance n is at most a constant times n<sup>1&minus;&epsilon;</sup>. <a href="https://arxiv.org/abs/2604.01214">Riddhipratim Basu, Vladas Sidoravicius, and Allan Sly</a> proved this bound for rotationally invariant first-passage percolation in the planar case. We prove it in every dimension d &ge; 2, with exponential tails on the scale n<sup>(1&minus;&epsilon;)/2</sup>. As in their work, our argument is an induction on the scale, but in place of their proof that the geodesic is chaotic, we use the averaging argument of <a href="https://arxiv.org/abs/math/0203262">Itai Benjamini, Gil Kalai, and Oded Schramm</a> together with a logarithmic improvement of the Efron&ndash;Stein inequality due to <a href="https://arxiv.org/abs/math/0609730">Michel Bena&iuml;m and Rapha&euml;l Rossignol</a>. In a <a href="https://github.com/nitromannitol/FPP-variance/blob/main/papers/CurvatureVariance.pdf">companion paper</a>, we prove the same bound on Z<sup>d</sup> in every direction in which the time constant satisfies a nondegenerate C<sup>2,&alpha;</sup> condition. No such condition is known for any distribution of the weights.',
    year: 2026
  },
  {
    id: "sandpile-avalanches-finite",
    topic: "sandpile",
    posted: "2026-10-09",
    thumbnail: "images/sandpile_avalanche.png",
    thumbnailAnimation: "sandpile-avalanche",
    altText: "The spanning tree given by the burning algorithm for a recurrent sandpile in a box of Z², the avalanche from one added grain shown wave by wave, then the tree paths between the marked vertices, the past of their common ancestor, and the edges counted by L.",
    title: "Sandpile avalanches in two dimensions are finite",
    authors: [
      { name: "Ahmed Bou-Rabee" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2610.13940" },
      { type: "Slides", url: "talks/sandpile_avalanches_slides.pdf" },
      { type: "Lean", url: "https://github.com/nitromannitol/finite-avalanche" }
    ],
    abstract: 'In the abelian sandpile on Z<sup>d</sup>, a site with at least 2d grains topples by sending one grain to each neighbor. <a href="https://doi.org/10.1007/s00220-004-1080-0">Athreya and J&aacute;rai</a> constructed the stationary state on Z<sup>d</sup> as the limit of the stationary distributions of finite boxes, and asked whether adding one grain at the origin almost surely causes only finitely many topplings. By a formula of Dhar, when a grain is added at the origin of a sandpile in the stationary distribution of a box, the expected number of topplings at a site x is proportional to the Green function G(0, x) of simple random walk in the box. As the box grows, this Green function stays bounded when d &ge; 3, where <a href="https://arxiv.org/abs/math/0408060">J&aacute;rai and Redig</a> proved that avalanches are almost surely finite, and grows logarithmically when d = 2, where <a href="https://arxiv.org/abs/1602.06475">Bhupatiraju, Hanson, and J&aacute;rai</a> showed that the expected radius of an avalanche is infinite. We prove that avalanches on Z<sup>2</sup> are almost surely finite: the probability that an avalanche reaches distance R is at most a constant times a negative power of log R. The proof begins with the decomposition of an avalanche in a box into waves, due to the <a href="https://doi.org/10.1016/0378-4371(94)90188-0">physicists Ivashkevich, Ktitarev, and Priezzhev</a>: while the origin is unstable, topple the origin once and then stabilize the other vertices, treating the origin as a sink; the vertices that topple form a wave. We count only the waves that a large avalanche must contain, and we bound their number by an expectation over a uniform spanning tree of the box.',
    year: 2026
  },
  {
    id: "subdiffusive-log-correlated-potential",
    topic: "homogenization",
    posted: "2026-10-08",
    thumbnail: "images/log_correlated_potential.png",
    thumbnailAnimation: "log-correlated-potential",
    altText: "A Brownian particle advected by the gradient of a log-correlated random potential.",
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
    altText: "The sites visited by a centrally excited random walk, rescaled to fill out a disk; color shows when each site was first visited.",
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
    altText: "A random walk on the randomly oriented Manhattan lattice, moving along the orientations of the horizontal and vertical lines.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Yuval Peres", url: "https://yuvalperes.com/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2609.07621" },
      { type: "Lean", url: "https://github.com/nitromannitol/Manhattan-Transience" },
      { type: "Answers", label: "Answers on displacement and decay rate", url: "https://github.com/nitromannitol/Manhattan-Transience#return-probabilities-and-scaling-limit-the-ai-generated-text" }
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
    altText: "The range of once-reinforced random walk on Z²; for β > 1 the walk favors previously crossed edges.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Yuval Peres", url: "https://yuvalperes.com/" }
    ],
    status: "submitted",
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2610.00090" },
      { type: "Lean", url: "https://github.com/nitromannitol/ORRW-Lower-Bound" }
    ],
    abstract: 'In once-reinforced random walk, every edge starts with weight one and is assigned weight &beta; &ge; 1 after its first crossing. At each step the walker chooses an incident edge with probability proportional to its weight. Davis (1990) introduced the model on Z. For sufficiently large reinforcement &beta;, the expected range in the first n steps was predicted by Ordemann et al. (2000) and independently by Beffara (2011) to have order n<sup>d/(d+1)</sup> on Z<sup>d</sup>. We prove the corresponding lower bound in every dimension d &ge; 2 and for every reinforcement parameter &beta;.',
    year: 2026
  },
  {
    id: "sharpness-critical-scaling-parking",
    topic: "idla",
    posted: "2026-09-02",
    title: "Sharpness and critical scaling of parking",
    thumbnail: "images/parking.svg",
    thumbnailAnimation: "parking",
    altText: "Cars performing independent simple random walks on the square lattice; a car parks when it reaches a spot that is still free.",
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
    altText: "The toppled set of the divisible sandpile, every site toppling in parallel.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Christoforos Panagiotis", url: "https://sites.google.com/view/christoforos-panagiotis/" }
    ],
    status: "submitted",
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2609.02829" },
      { type: "Gallery", url: "gallery/#divisible-percolation" },
      { type: "Lean", url: "https://github.com/nitromannitol/Divisible-Sandpile-Percolation" },
      { type: "Answers", label: "Answer to Problem 1.5 (Gaussian masses)", url: "https://github.com/nitromannitol/ARW-Critical/tree/main/lean/divisible-d4" }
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
    altText: "The sites visited by an Eulerian walker; the color records the circuit in which each site was first visited.",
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
    altText: "Sample paths started from a common origin, without force (blue) and under a small constant force (gold); time runs left to right.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Ruizhe Xu", url: "https://arxiv.org/search/?query=%22Ruizhe+Xu%22&searchtype=author&abstracts=show&order=-announced_date_first&size=50" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2605.26082" },
      { type: "Lean", url: "https://github.com/nitromannitol/einstein-relation-lean" }
    ],
    abstract: 'The <a href="https://en.wikipedia.org/wiki/Einstein_relation_(kinetic_theory)">Einstein relation</a> describes the response of a diffusing particle to a small constant external force. It states that, as the force tends to zero, the ratio of the limiting velocity to the force magnitude converges to the diffusivity matrix of the unforced particle, evaluated in the force direction. The Einstein relation is a prototype of <a href="https://en.wikipedia.org/wiki/Fluctuation-dissipation_theorem">fluctuation&ndash;dissipation</a>: the principle that the equilibrium fluctuations of a system determine its response to a small external perturbation. <a href="https://arxiv.org/abs/1005.5665">Gantert, Mathieu, and Piatnitski</a> (2012) proved this identity for reversible diffusions in random environments. We prove a quantitative version, with an explicit quenched algebraic rate.',
    year: 2026
  },
  {
    id: "critical-long-range-rcm",
    topic: "homogenization",
    posted: "2026-04-22",
    title: "Quantitative homogenization for the critical long-range random conductance model",
    thumbnail: "images/critical_long_range_rw.png",
    thumbnailAnimation: "long-range-walk",
    altText: "A sample path of the critical long-range random walk on Z² with jump kernel |z|⁻⁴ and random conductances.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Paul Dario", url: "https://pauldario.pages.math.cnrs.fr/webpage-of-paul-dario/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2604.21143" },
      { type: "Lean", url: "https://github.com/nitromannitol/critical-long-range-conductance" }
    ],
    abstract: 'We consider the long-range random conductance model on Z<sup>d</sup> at the critical exponent: the jump rate between sites x and y is a({x,y}) |x-y|<sup>-(d+2)</sup>, where the conductances a({x,y}) are independent, uniformly elliptic and have a common mean. Below the critical exponent (d+2) <a href="https://arxiv.org/abs/1805.04344">the walk converges to a stable process</a>; above it, <a href="https://arxiv.org/abs/2004.01971">to Brownian motion</a> with diffusive &radic;t scaling. At criticality the second moment of the jump kernel diverges logarithmically. We establish quantitative homogenization of the associated heat equation at the rate 1/&radic;|ln &epsilon;|, where &epsilon; is the lattice spacing. As a consequence, we deduce annealed convergence of the random walk to Brownian motion under the anomalous &radic;(t log t) scaling. Unlike in standard homogenization, the effective diffusivity is determined by the mean conductance alone, with no corrector contribution at leading order.',
    year: 2026
  },
  {
    id: "gff-idla-cylinder",
    topic: "idla",
    posted: "2026-04-22",
    title: "Gaussian fluctuations for Internal DLA on cylinders",
    thumbnail: "images/idla_cylinder.png",
    thumbnailAnimation: "idla-cylinder",
    altText: "Internal DLA on a cylinder V_N × Z, growing upward from its base.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Vittoria Silvestri", url: "https://vittoriasilvestri.wordpress.com/" },
      { name: "Ariel Yadin", url: "https://www.math.bgu.ac.il/~yadina/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2604.21142" },
      { type: "Lean", url: "https://github.com/nitromannitol/IDLA-Cylinder-GFF" }
    ],
    abstract: 'Internal DLA is a random growth model whose limit shape and fluctuations are well understood on the lattice Z<sup>d</sup> and on the cylinder Z<sub>N</sub> &times; Z. On Z<sup>d</sup>, <a href="https://arxiv.org/abs/1101.0596">David Jerison, Lionel Levine, and Scott Sheffield</a> showed that the average fluctuations converge to a variant of the Gaussian free field (GFF); in a <a href="https://arxiv.org/abs/1310.5063">companion paper</a> the same authors considered IDLA on the cylinder Z<sub>N</sub> &times; Z and proved that space-time averages of the fluctuations converge to the ordinary GFF. In this note we generalise this result by showing that, for any vertex-transitive base graph V<sub>N</sub> satisfying an eigenvalue convergence condition, the average fluctuations of IDLA on the cylinder V<sub>N</sub> &times; Z are given by a GFF. On the way, we present an improved bound on the clusters&rsquo; maximal fluctuations, which is of independent interest and which implies a shape theorem for IDLA on V<sub>N</sub> &times; Z for any vertex-transitive base graph V<sub>N</sub>.',
    year: 2026
  },
  {
    id: "divisible-sandpile-rwrs",
    topic: "idla",
    posted: "2026-04-15",
    title: "Divisible sandpiles via random walks in random scenery",
    thumbnail: "images/divisible_sandpile.png",
    thumbnailAnimation: "sandpile-rwrs",
    altText: "The odometer of the divisible sandpile with i.i.d. initial masses.",
    authors: [
      { name: "Ahmed Bou-Rabee" },
      { name: "Yuval Peres", url: "https://yuvalperes.com/" },
      { name: "Ecaterina Sava-Huss", url: "https://www.math.tugraz.at/~sava/" }
    ],
    links: [
      { type: "arXiv", url: "https://arxiv.org/abs/2604.13968" },
      { type: "Lean", url: "https://github.com/nitromannitol/Divisible-Sandpile-RWRS" },
      { type: "Answers", label: "Answer to the question at p = 3", url: "https://github.com/nitromannitol/ARW-Critical/tree/main/lean/divisible-endpoint" },
      { type: "Answers", label: "Answer on explosion at mean one (vertex-transitive graphs)", url: "https://github.com/nitromannitol/laplacian-growth-lean#proposed-additions" }
    ],
    abstract: 'The divisible sandpile, <a href="https://arxiv.org/abs/0704.0688">introduced by Lionel Levine and Yuval Peres</a>, is a continuous-mass version of the abelian sandpile: a vertex with mass greater than 1 distributes the excess equally among its neighbors. We analyze an optimal stopping problem for random walk in random scenery on general graphs, and determine when it has a finite optimum. We use this to extend a theorem of <a href="https://arxiv.org/abs/1501.07258">Levine, Murugan, Peres, and Ugurcan</a>. They proved that on a vertex-transitive graph, the divisible sandpile with i.i.d. initial masses of mean &mu; stabilizes almost surely if &mu; &lt; 1, explodes if &mu; &gt; 1, and explodes if &mu; = 1 with positive finite variance. Their proofs rely on conservation of mean mass under toppling. This conservation extends to unimodular random graphs, but fails on general graphs. We prove explosion for all infinite bounded-degree graphs whenever &mu; &ge; 1, and stabilization for &mu; &lt; 1 provided the initial masses have finite p-th moment for some p &gt; 3. Our conditions are nearly sharp: we exhibit unbounded-degree graphs on which sandpiles with &mu; &gt; 1 stabilize, and for every p &lt; 3 we construct bounded-degree graphs on which sandpiles with &mu; &lt; 1 and finite p-th moment explode.',
    year: 2026
  },
  {
  id: "algebraic-sd",
  topic: "homogenization",
  posted: "2026-01-29",
  title: "Superdiffusion and anomalous regularization in self-similar random incompressible flows",
  thumbnail: "images/algebraic-sd.png",
  thumbnailAnimation: "algebraic-superdiffusion",
  altText: "The path of a Brownian particle advected by a multiscale random incompressible flow.",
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
abstract: 'A Brownian particle advected by an incompressible random drift undergoes enhanced diffusion. When the drift has long-range correlations—specifically, when the stream matrix has positive Hurst exponent γ > 0—physicists <a href="references/sdphys1.pdf">predicted</a> <a href="references/sdphys2.pdf">since</a> <a href="references/sdphys3.pdf">the</a> <a href="references/sdphys4.pdf">1980s</a> that the particle should be superdiffusive, with mean squared displacement growing like t<sup>2/(2-γ)</sup>. We prove this prediction in the perturbative regime γ ≪ 1. In <a href="https://arxiv.org/abs/2404.01115">previous work</a>, we treated the critical case γ = 0 and proved convergence to Brownian motion under superdiffusive scaling. We also prove anomalous regularization: solutions of the associated elliptic equation are Hölder continuous with exponent 1 - Cγ<sup>1/2</sup>, uniformly in the molecular diffusivity. See this <a href="https://www.scottnarmstrong.com/2026/01/superdiffusivity-anomalous-regularization/">blog post</a> for more.', 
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
abstract: 'We prove that random walks on a family of tilings of d-dimensional Euclidean space, orthogonal tilings, with a canonical choice of conductances, converge to Brownian motion modulo time parameterization. This class of tilings includes Delaunay triangulations (the dual of Voronoi tessellations) and sphere packings. Our regularity assumptions are deterministic and mild. For example, our results apply to Delaunay triangulations with vertices sampled from a d-dimensional Gaussian multiplicative chaos measure; this can be viewed as a higher-dimensional analog of scaling limit results for random walk on discretizations of LQG in two dimensions (<a href="https://arxiv.org/abs/1807.07511">Gwynne, Miller, and Sheffield (2022)</a>). As part of our proof, we establish the uniform convergence of certain finite volume schemes for the Laplace equation, with quantitative bounds on the rate of convergence. In the special case of two dimensions, we give a new, short proof of the main result of <a href="https://arxiv.org/abs/1906.01613">Gurel-Gurevich, Jerison, and Nachmias (2020)</a>, which in turn generalized earlier work by <a href="references/dubjeko1999.pdf">Dubejko (1999)</a>, <a href="https://arxiv.org/abs/0810.2188">Chelkak-Smirnov (2011)</a>, <a href="https://arxiv.org/abs/1110.6737">Skopenkov (2013)</a>, and <a href="https://arxiv.org/abs/1511.01209">Werness (2015)</a>. Orthogonal tilings in two dimensions include isoradial graphs; convergence of the Dirichlet problem on isoradial graphs was used by <a href="https://arxiv.org/abs/0910.2045">Chelkak and Smirnov (2012)</a> to prove convergence of the critical Ising model.',
    thumbnail: "images/rw_sphere_packing.png",
    thumbnailAnimation: "sphere-packing",
    altText: "A random walk with the canonical conductances on a planar orthogonal tiling.",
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
abstract: 'A Brownian particle advected by an incompressible vector field undergoes enhanced diffusion. The extent of this enhancement depends on the correlation structure of the field. Above a critical correlation threshold, the particle is expected to be superdiffusive, with mean squared displacement scaling algebraically in time (t<sup>α</sup>, α > 1). Below the threshold, diffusion is enhanced, but the particle retains the usual diffusive scaling (α = 1). In the critical case studied here, the mean squared displacement has order t√log(t), so the typical displacement is √t·(log t)<sup>1/4</sup>. More precisely, for almost every realization of the vector field, |log ε<sup>2</sup>|<sup>−1/4</sup> εX<sub>t/ε<sup>2</sup></sub> converges in law to √(2c<sub>*</sub><sup>1/2</sup>)W<sub>t</sub>. This rate was predicted using heuristic renormalization-group arguments beginning in the 1980s. The proof is based on a rigorous renormalization group argument in which we inductively analyze coarse-grained diffusivities, scale-by-scale. We also prove a quenched invariance principle under this superdiffusive scaling. See this <a href="https://www.scottnarmstrong.com/2024/04/superdiffusive-clt/">blog post</a> and <a href="https://www.quantamagazine.org/new-superdiffusion-proof-probes-the-mysterious-math-of-turbulence-20250516/">Quanta article</a> for more.',
    thumbnail: "images/sd.png",
    thumbnailAnimation: "critical-superdiffusion",
    altText: "The path of a Brownian particle advected by a random incompressible flow.",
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
    abstract: 'Bounded harmonic functions are constant. However, there are non-constant harmonic functions on R<sup>d</sup> that are bounded on all but a small fraction of space (see <a href="https://link.springer.com/book/10.1007/978-3-642-61983-0">[Ch 3, Problems 158-160]</a>). Such functions also exist on Z<sup>d</sup> for d &ge; 3, but not on periodic planar graphs. We prove that for any periodic planar graph G, there exists a constant &alpha;(G) such that any discrete harmonic function which is bounded on a (1 - &alpha;(G))-density of the graph is constant. A key ingredient is a new unique continuation result for the weighted graph Laplacian. The proof relies on the structure of level sets of discrete harmonic functions, using arguments as in <a href="https://arxiv.org/abs/2303.04736">Bou-Rabee, Cooperman, and Dario (2023)</a> which exploit the fact that, on a planar graph, the sub- and super-level sets cannot cross over each other. In the special case of the square lattice this yields a new, geometric proof of the Liouville theorem of <a href="https://arxiv.org/abs/1712.07902">Lev Buhovsky, Alexander Logunov, Eugenia Malinnikova, and Mikhail Sodin</a>. Their ideas were later used by <a href="https://arxiv.org/abs/1809.09041">Jian Ding and Charles Smart</a> to prove localization near the edge for the Anderson-Bernoulli model on the square lattice.',
    thumbnail: "images/unique_continuation.png",
    thumbnailAnimation: "unique-continuation",
    altText: "An illustration of the proof of unique continuation on planar graphs.",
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
      { type: "Lean", url: "https://github.com/nitromannitol/Percolation-Rigidity" },
      { type: "Answers", label: "Proof of Conjecture 6.1", url: "https://github.com/nitromannitol/Sandpile-Percolation-Ball" },
      { type: "Answers", label: "Answers to Problems 1.4–1.7", url: "https://github.com/nitromannitol/Percolation-Rigidity-Questions" }
    ],
  abstract: 'Harmonic functions of polynomial growth on R<sup>d</sup> are polynomials. <a href="https://arxiv.org/abs/1609.09431">Scott Armstrong and Paul Dario</a> proved the analogue of this fact on the supercritical percolation cluster, using the fact that, on large scales, the cluster resembles R<sup>d</sup>. However, in models such as the <a href="https://arxiv.org/abs/1109.0449?context=math">Ising model</a>, the <a href="https://arxiv.org/abs/1012.4809">abelian sandpile</a>, and <a href="https://arxiv.org/abs/1508.04284">Anderson localization</a>, small-scale changes in the graph induce qualitatively distinct global behavior. Motivated by this, we prove three theorems on the supercritical cluster that do not hold on Z<sup>d</sup>. Using quantitative homogenization, we show the absence of non-constant Lipschitz harmonic functions and the absence of non-constant integer-valued harmonic functions of at most linear growth. In dimension 2, we also show that a function harmonic outside a finite set, with integer-valued graph Laplacian and uniform decay faster than 1/|x|, must have finite support. We expect these results and our techniques will help in understanding other models on the cluster. (The final section includes many conjectures and partial results regarding the abelian sandpile on the cluster.) AI-generated answers to Problems 1.5–1.7 of the paper, checked in Lean, are <a href="https://github.com/nitromannitol/Percolation-Rigidity-Questions">here</a>.',
    thumbnail: "images/lipschitz-percolation-harmonic.png",
    thumbnailAnimation: "percolation-harmonic",
    altText: "The gadget T_n from the proof that integer-valued harmonic functions of at most linear growth on the cluster are constant.",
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
    abstract: 'We prove the convergence of internal diffusion limited aggregation on a family of random planar maps, mated-CRT maps, to the LQG harmonic balls constructed in <a href="https://arxiv.org/abs/2208.11795">our previous work</a>. The proof combines an idea of <a href="https://arxiv.org/abs/1111.0486">Hugo Duminil-Copin, Cyrille Lucas, Ariel Yadin, and Amir Yehudayoff</a> together with inputs from LQG theory. Mated-CRT maps are currently the only random planar maps for which the <a href="https://arxiv.org/abs/2003.10320">convergence of random walk to Liouville Brownian motion</a> has been established, and this fact is used in our proof. An open problem is whether the fluctuations of IDLA on the mated-CRT map around its limit shape have a scaling limit.',
    thumbnail: "images/idla_matedcrt.png",
    thumbnailAnimation: "mated-crt-idla",
    altText: "Internal DLA on a mated-CRT map: random walks started at the root, each stopped at the first unoccupied cell, form a cluster close to an LQG harmonic ball.",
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
    abstract: 'Harmonic balls are domains which satisfy the mean-value property for harmonic functions. We establish the existence and uniqueness of harmonic balls on Liouville quantum gravity (LQG) surfaces using the obstacle problem formulation of Hele-Shaw flow. We conjecture that LQG harmonic balls are the scaling limit of internal diffusion limited aggregation on random planar maps. Almost surely, for Lebesgue-almost every mass, they are neither <a href = "https://arxiv.org/abs/2109.01252">LQG metric balls</a> nor Lipschitz domains; for every mass, the boundaries of their complementary components are Jordan curves. Open problems include computing the Hausdorff dimension of the boundary of an LQG harmonic ball, and constructing the analogue of Hele-Shaw geodesics on LQG surfaces.',
    thumbnail: "images/harmonic_ball.png",
    thumbnailAnimation: "harmonic-ball",
    altText: "LQG harmonic balls of increasing mass.",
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
      { type: "Code", url: "https://github.com/nitromannitol/f-lattice-recursion" },
      { type: "Lean", url: "https://github.com/nitromannitol/f-lattice-lean" }
    ],
abstract: 'The scaling limit of the abelian sandpile is a fully nonlinear elliptic PDE that depends on the lattice. This dependence is expressed through the quadratic growths of integer-valued, lattice-superharmonic functions (see <a href="https://arxiv.org/abs/1611.00411">Section 6 of this survey</a> for an exposition). <a href="https://annals.math.princeton.edu/2017/186-1/p01">Lionel Levine, Wesley Pegden, and Charles Smart showed</a> that the set of integer superharmonic matrices on the square lattice is the downwards closure of an Apollonian circle packing, and they derived a numerical algorithm which can determine the set of integer superharmonic matrices on periodic graphs up to arbitrary precision (see these <a href="https://www.math.cmu.edu/~wes/sandgallery.html">simulations by Pegden</a>). We prove that the set of quadratic growths achievable by integer superharmonic functions on the F-lattice, a periodic subgraph of the square lattice with oriented edges, has the structure of an overlapping circle packing. The proof recursively constructs a distinct pair of recurrent functions for each rational point on a hyperbola. This proves a conjecture of Smart (2013) and completely describes the scaling limit of the Abelian sandpile on the F-lattice.'
,
    thumbnail: "images/flattice.png",
    thumbnailAnimation: "f-lattice",
    altText: "Exact parent odometer patterns combining into child pairs along a highlighted branch of the modified Farey recursion."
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
      { type: "Lean", url: "https://github.com/nitromannitol/Pareto-Peeling", note: "Theorem 1.1 requires a small correction, and the Lean proves the corrected version." },
      { type: "Code", url: "https://github.com/nitromannitol/2d_pareto_peeling" }
    ],
  abstract: 'Pareto hull peeling is a discrete algorithm, generalizing convex hull peeling, for sorting points in Euclidean space. We prove that Pareto peeling of a random point set in two dimensions has a scaling limit described by a first-order Hamilton-Jacobi equation and give an explicit formula for the limiting Hamiltonian, which is both non-coercive and non-convex. This proves a <a href="references/caldernotes.pdf">conjecture of Jeff Calder</a>, and contrasts with convex peeling, which converges to curvature flow (<a href="https://arxiv.org/abs/1805.08278">Jeff Calder and Charles Smart</a>). In higher dimensions we prove convergence when the norm is &#8467;<sup>&infin;</sup>, and conjecture a limit with a different scaling for &#8467;<sup>1</sup> in three dimensions. (Theorem 1.1 requires a small correction, and the <a href="https://github.com/nitromannitol/Pareto-Peeling">Lean formalization</a> proves the corrected version.)',
    thumbnail: "images/pareto_peeling.png",
    thumbnailAnimation: "pareto-peeling",
    altText: "Successive Pareto peels of a random point set in the plane."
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
  abstract: 'Some sandpiles explode: sites topple without stopping. We establish sufficient conditions under which a limit shape exists and show via a family of counterexamples that convergence may not occur in general. The proof uses a coupling with <a href="references/schonmann.pdf">bootstrap percolation</a> and a static renormalization inspired by Schonmann&rsquo;s proof for bootstrap percolation. This project grew out of a question posed by Lionel Levine during <a href="https://math7710.wordpress.com/2020/10/13/october-13-student-research-projects/"> an online topics class he ran during the COVID pandemic.</a>',
    thumbnail: "images/exploding_pile.png",
    thumbnailAnimation: "exploding-sandpile",
    altText: "The set of sites that have toppled in an exploding random sandpile."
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
      { type: "Lean", url: "https://github.com/nitromannitol/Dynamic-Dimensional-Reduction" },
      { type: "Answers", label: "Results on Problems 1.2–1.4", url: "https://github.com/nitromannitol/ARW-Critical/tree/main/lean/dimensional-reduction" }
    ],
abstract: 'Dimensional reduction in sandpiles, the property that central cross sections of d-dimensional sandpiles coincide almost exactly with (d&minus;1)-dimensional sandpiles, has been known experimentally since <a href="references/LKG.pdf">at least 1990</a>. We prove the dimensional reduction conjecture of Fey, Levine, and Peres (2010) on the hypercube. The proof shows that dimensional reduction, symmetry, and regularity of the Abelian sandpile persist during the parallel toppling process.',
    thumbnail: "images/dim_reduction.png",
    thumbnailAnimation: "dimensional-reduction",
    altText: "Parallel toppling on the three-dimensional hypercube; the odometer on the center slice coincides with the two-dimensional parallel toppling odometer."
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
      { type: "Pictures", url: "https://twitter.com/sandpileofthed1" },
      { type: "Answers", label: "Answer to the question in Section 9.3", url: "https://github.com/nitromannitol/ARW-Critical/tree/main/lean/odometer-growth" }
    ],
        abstract:"We prove that Abelian sandpiles on Z<sup>d</sup> with random initial states converge almost surely to unique scaling limits. The scaling limit is the Laplacian of the solution to an elliptic obstacle problem with two operators: one depends on the distribution of the randomness, and the other is the one appearing in the scaling limit of the single source sandpile. The proof follows the Armstrong-Smart program for stochastic homogenization of uniformly elliptic equations.",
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
