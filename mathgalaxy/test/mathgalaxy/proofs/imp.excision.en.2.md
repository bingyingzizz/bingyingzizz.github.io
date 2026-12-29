# imp.excision · implication · draft translation

**Second step: homology isomorphism.** Compare the two short exact sequences of chain complexes
$$0\to S_*(V)\to B\to B/S_*(V)\to0,\qquad 0\to S_*(V)\to S_*(X)\to S_*(X)/S_*(V)\to0.$$
The map from first to second is identity on the first term and inclusion in the middle. Since interiors of $U,V$ cover $X$, by `lem.small-chains` the middle inclusion induces an isomorphism on homology. Negate the chain grading and use `thm.long-exact` and its naturality to get a commutative diagram of long exact sequences. Center five terms on homology of the last term; the other four vertical maps are isomorphisms, so `thm.five-lemma` gives an isomorphism on the central map.

> continued in proofs/imp.excision.en.3.md
