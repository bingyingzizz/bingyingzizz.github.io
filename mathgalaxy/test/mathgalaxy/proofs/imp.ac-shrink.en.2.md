# imp.ac-shrink · implication · draft translation

Use the well-ordering theorem to well-order the index set, then reindex it by its order type as $i<\kappa$. Also well-order the open sets in the topology so that whenever several choices are available, choose the least one. Define the open sets below by well-ordered recursion. To make the rule defined for every initial segment, temporarily choose the empty set if that initial segment contains a nonopen set or if there is no suitable open set at the current step. We prove by transfinite induction that this fallback is never used in the actual construction and that we retain the open cover for every $\alpha\le\kappa$:

$$\mathcal W_\alpha=\{V_j:j<\alpha\}\cup\{U_k:\alpha\le k<\kappa\}.$$

> continued in proofs/imp.ac-shrink.en.3.md
