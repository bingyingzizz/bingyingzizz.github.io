# imp.abtop-exact-free · implication (derived) · draft translation

prop.abtop-to-abcond + prop.cond-epi-open-surjective + prop.cond-epi + thm.cond-equiv-fchaus + prop.condab-section ⇒ prop.exact-sequence-topo-ab

Test the sequence termwise on free compact Hausdorff test spaces

Let $F$ be a free compact Hausdorff space within the bound. By the topological kernel condition on $u$, $C(F,M')$ embeds pointwise via $u$ into $C(F,M)$, with image exactly the maps whose composite with $v$ is identically zero. This is also the limit-preservation property of `prop.abtop-to-abcond`.

To $v$ apply `prop.cond-epi-open-surjective` to obtain an epimorphism of the underlying condensed sets. By `prop.cond-epi`, $C(F,M)\to C(F,M'')$ is surjective; therefore the three terms are exact on every $F$.

> continued in proofs/imp.abtop-exact-free.en.2.md
