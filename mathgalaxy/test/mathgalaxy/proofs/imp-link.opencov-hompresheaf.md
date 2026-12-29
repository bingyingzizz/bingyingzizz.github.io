# 沿开覆盖的余积映射下降
`imp-link.opencov-hompresheaf` · 推出 · strong 边 · 根 `../`

`prop.open-covering-covering` 开覆盖给出覆盖 + `prop.cond-epi-regular` Cond 的满态射都是正则的 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `def.slice-category` 切片范畴 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `prop.hom-presheaf-sheaf` Hom 预层是层

对开覆盖 $U=\bigcup_i U_i$，由 `prop.open-covering-covering`，映射 $q:\coprod_i\underline{U_i}\to\underline U$ 是满态射，再由 `prop.cond-epi-regular`，它是其核对的余等化子。由 `thm.cond-topos`，凝聚态集范畴是拓扑斯，其中余积在拉回下稳定，核对因此是各 $\underline{U_i}\times_{\underline U}\underline{U_j}=\underline{U_i\cap U_j}$ 的余积，最后的等式由 `prop.condensation-sheaf` 得到。给定各支上相容的截面，所得从余积到 $Y$ 的态射等化核对，所以唯一下降为 $\underline U\to Y$。它与到 $\underline X$ 的结构态射相容，因为预合成满态射 $q$ 后相容。故

> 续见 proofs/imp-link.opencov-hompresheaf.2.md
