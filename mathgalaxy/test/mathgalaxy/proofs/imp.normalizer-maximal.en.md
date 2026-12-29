# imp.normalizer-maximal · implication · reviewed translation

prop.stabilizer-subgroup ⇒ prop.normalizer-maximal

Regard the entire subset as a single point

On the power set of $G$, put $g\cdot S=gSg^{-1}$. The identity preserves each subset, and $g(hSh^{-1})g^{-1}=(gh)S(gh)^{-1}$, so this is a group action. The stabilizer of the point $S$ is precisely $N_G(S)$. The first assertion follows because stabilizers are subgroups.

For every $h\in H$ we have $hHh^{-1}=H$, so $H\le N_G(H)$. Every element of the normalizer preserves $H$, hence $H$ is normal in the normalizer. Conversely, if $H\trianglelefteq K\le G$, then every element of $K$ preserves $H$, so $K\le N_G(H)$. Taking $K=G$ gives the final criterion.

[Chinese original](./imp.normalizer-maximal.md)
