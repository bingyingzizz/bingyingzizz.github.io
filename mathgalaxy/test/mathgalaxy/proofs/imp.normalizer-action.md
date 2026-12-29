# 逐点固定的元素恰好构成作用的核
`imp.normalizer-action` · 推出 · strong 边 · 根 `../`

`prop.normalizer-maximal` 正规化子的最大性 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.first-iso` 群的第一同构定理 + `prop.automorphism-group` 自同构群的复合与取逆 → `prop.normalizer-action` 正规化子对其子群的共轭作用

由正规化子的最大性，$H$ 在 $N_G(H)$ 中正规。每个 $g\in N_G(H)$ 给出 $H$ 上的映射 $c_g(h)=ghg^{-1}$。它保持乘法，逆为 $c_{g^{-1}}$，故为自同构。由自同构群的复合与取逆性质，这些映射都属于复合运算下的群 $\operatorname{Aut}(H)$。又 $c_{gk}=c_g\circ c_k$，所以 $g\mapsto c_g$ 是群同态。

> 续见 proofs/imp.normalizer-action.2.md
