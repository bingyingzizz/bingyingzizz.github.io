# imp.cond-projectives · implication · draft translation

prop.cond-epi + prop.cond-limits-colimits + ax.choice + prop.condensation-sheaf + def.generator ⇒ prop.cond-projectives

Using finite covers and the lifting property of free compact spaces

**Projectivity.** Let $F$ be a free compact space within the bound, and put $h_F=\underline F$. By `prop.condensation-sheaf` it is a condensed set. For every epimorphism of sheaves $X\to Y$, by `prop.cond-epi` the map $X(F)\to Y(F)$ is surjective. Under the natural bijections expressing sections by morphism sets in part 3 of `prop.condensation-sheaf` (the Yoneda bijection), this is equivalent to surjectivity of $\operatorname{Hom}(h_F,X)\to\operatorname{Hom}(h_F,Y)$. Thus $h_F$ is projective.

> continued in proofs/imp.cond-projectives.en.2.md
