# 沿商映射下降连续映射，再用极限与可表示预层的泛性质
`imp.condensation-sheaf` · 推出 · strong 边 · 根 `../`

`def.condensation` 拓扑空间的凝聚态化 + `def.condensed-set` 凝聚态集 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.cond-limits-colimits` Cond 的极限与余极限 + `def.limit` 极限/余极限 + `lem.yoneda` 米田引理 → `prop.condensation-sheaf` 凝聚态化的层条件与极限

**可表示情形。** 若 $S$ 在界内，$\underline S$ 就是测试景上的可表示预层 $\operatorname{Hom}(-,S)$，层之间的态射又是预层之间的态射，故所求双射是 `lem.yoneda`。取 $F=\underline{S'}$，得到 $\operatorname{Hom}_{\mathrm{Cond}}(\underline S,\underline{S'})\cong C(S,S')$，它的逆把 $f$ 送到 $\underline f$，这就是全忠实性。
