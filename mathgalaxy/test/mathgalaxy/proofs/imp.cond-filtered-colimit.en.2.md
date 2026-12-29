# imp.cond-filtered-colimit · implication · draft translation

**Part 1.** Put $P(S)=\varinjlim_iX_i(S)$. By `prop.condensed-criterion` each $X_i$ sends finite coproducts to finite products and quotients by closed equivalence relations to equalizers. By `prop.filtered-exact`, filtered colimits of sets preserve finite products and equalizers, so $P$ satisfies both criteria and is a condensed set. By `prop.cond-limits-colimits`, the colimit of condensed sets is the sheafification of $P$, and since $P$ is already a sheaf the colimit is $P$ itself.

**Part 2.** By `prop.condensation-sheaf`, the two sides are naturally isomorphic to $\varinjlim_iX_i(S)$ and $(\varinjlim_iX_i)(S)$ respectively, and the canonical map corresponds to the bijection in part 1.

> continued in proofs/imp.cond-filtered-colimit.en.3.md
