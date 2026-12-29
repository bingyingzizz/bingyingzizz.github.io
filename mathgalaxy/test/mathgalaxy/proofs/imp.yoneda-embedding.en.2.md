# imp.yoneda-embedding · implication · draft translation

Suppose a small diagram $D$ in $\mathcal C$ has a limit $L$. Sending its limiting cone into the presheaf category gives a comparison map $h_L\to\varprojlim_i h_{D(i)}$. By `thm.presheaf-limits-colimits`, limits of presheaves are computed pointwise, so the component at $Z$ is $\operatorname{Hom}(Z,L)\to\varprojlim_i\operatorname{Hom}(Z,D(i))$. For the functor $\operatorname{Hom}(Z,-)$, this map is bijective by `prop.representable-preserves-limits`. Hence by `prop.natural-iso-pointwise` the comparison map is an isomorphism.

> continued in proofs/imp.yoneda-embedding.en.3.md
