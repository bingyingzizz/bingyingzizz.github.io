# 把整个子集看成一个点
`imp.normalizer-maximal` · 推出 · strong 边 · 根 `../`

`prop.stabilizer-subgroup` 稳定子是子群 → `prop.normalizer-maximal` 正规化子的最大性

在 $G$ 的幂集上令 $g\cdot S=gSg^{-1}$。单位元保持每个子集，且 $g(hSh^{-1})g^{-1}=(gh)S(gh)^{-1}$，故这是群作用。点 $S$ 的稳定子正是 $N_G(S)$，由稳定子是子群可知第一条。

对每个 $h\in H$，$hHh^{-1}=H$，所以 $H\le N_G(H)$。正规化子中所有元素都保持 $H$，故 $H$ 在其中正规。反过来，若 $H\trianglelefteq K\le G$，则 $K$ 的每个元素都保持 $H$，所以 $K\le N_G(H)$。取 $K=G$ 即得最后的判据。
