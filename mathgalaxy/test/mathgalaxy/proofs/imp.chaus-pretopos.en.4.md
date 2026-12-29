# imp.chaus-pretopos · implication · draft translation

**Finite coproducts.** By iteration of `prop.coproduct-chaus` and taking the empty space as initial, finite coproducts are topological disjoint unions. Summand inclusions are monic, and different summands have empty fiber product. Given maps $S_i\to B$ and any $T\to B$, let $P=(\coprod_i S_i)\times_B T$. Taking inverse images of the summands along $P\to\coprod_i S_i$ gives pairwise disjoint clopen subspaces covering $P$, namely $S_i\times_B T$. Hence the canonical map
$$\coprod_i(S_i\times_B T)\longrightarrow P$$
is a homeomorphism; its inverse is continuous because on each open piece it is the corresponding summand inclusion. Even for the empty index set, both sides are empty.

> continued in proofs/imp.chaus-pretopos.en.5.md
