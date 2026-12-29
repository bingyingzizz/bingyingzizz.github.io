# 沿商映射下降连续映射，再用极限与可表示预层的泛性质
`imp.condensation-sheaf` · 推出 · strong 边 · 根 `../`

`def.condensation` 拓扑空间的凝聚态化 + `def.condensed-set` 凝聚态集 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.cond-limits-colimits` Cond 的极限与余极限 + `def.limit` 极限/余极限 + `lem.yoneda` 米田引理 → `prop.condensation-sheaf` 凝聚态化的层条件与极限

**极限。** 设 $(X_i)$ 是拓扑空间的小图。按 `def.limit`，到极限的连续映射就是相容的连续映射族，故 $C(S,\varprojlim_iX_i)\cong\varprojlim_iC(S,X_i)$，且对 $S$ 自然。由 `prop.cond-limits-colimits`，凝聚态集的极限逐点计算，所以 $\underline{\varprojlim_iX_i}\cong\varprojlim_i\underline{X_i}$。取纤维积的图即得第一个特例。对子空间 $A,B$，映射 $x\mapsto(x,x)$ 与第一投影给出互逆的连续映射 $A\cap B\cong A\times_XB$，

> 续见 proofs/imp.condensation-sheaf.4.md
