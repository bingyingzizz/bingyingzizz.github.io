# imp-link.opencov-hompresheaf · implication · draft translation

For the open covering $U=\bigcup_i U_i$, the map $q:\coprod_i\underline{U_i}\to\underline U$ is an epimorphism by `prop.open-covering-covering`. Then `prop.cond-epi-regular` identifies it as the coequalizer of its kernel pair. According to `thm.cond-topos`, the category of condensed sets is a topos, where coproducts are stable under pullback. Hence the kernel pair is the coproduct of the objects $\underline{U_i}\times_{\underline U}\underline{U_j}=\underline{U_i\cap U_j}$, using `prop.condensation-sheaf` for the last equality. Compatible sections on all members of the cover give a map from the coproduct to $Y$ equalizing the kernel pair, which uniquely descends to $\underline U\to Y$. It i

> continued in proofs/imp-link.opencov-hompresheaf.en.3.md
