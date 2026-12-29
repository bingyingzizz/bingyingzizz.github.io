# imp.pcp-michael-refinement · implication · draft translation

**First obtain a closed refinement.** Given an open cover $\mathcal U$, use `prop.t3-shrink` and the axiom of choice to choose an open neighborhood of every point whose closure lies in a member of the cover. Apply the hypothesis to the open cover formed by these neighborhoods, then take the closures of the refinement members to obtain a closed refinement $\{F_i\}$. By `prop.locally-finite-closure`, it is still locally finite. For every $i$, choose $U_i\in\mathcal U$ so that $F_i\subseteq U_i$.

> continued in proofs/imp.pcp-michael-refinement.en.3.md
