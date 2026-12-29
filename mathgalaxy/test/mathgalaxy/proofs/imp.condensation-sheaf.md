# 沿商映射下降连续映射，再用极限与可表示预层的泛性质
`imp.condensation-sheaf` · 推出 · strong 边 · 根 `../`

`def.condensation` 拓扑空间的凝聚态化 + `def.condensed-set` 凝聚态集 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.cond-limits-colimits` Cond 的极限与余极限 + `def.limit` 极限/余极限 + `lem.yoneda` 米田引理 → `prop.condensation-sheaf` 凝聚态化的层条件与极限

**层条件。** 设有限族 $(p_i:S_i\to S)_{i\in I}$ 联合满，$u_i\in C(S_i,X)$ 在每个 $S_i\times_SS_j$ 上相容。由 `prop.coproduct-chaus`，$T=\coprod_iS_i$ 是紧 Hausdorff 空间。各 $u_i$ 拼成连续映射 $u:T\to X$，各 $p_i$ 拼成连续满射 $p:T\to S$。相容性说明，只要 $p(t)=p(t')$，就有 $u(t)=u(t')$，故存在唯一的函数 $v:S\to X$ 使 $vp=u$。由 `prop.chaus-quotient-equiv`，$p$ 是商映射，再由 `prop.quotient-continuity`，$v$ 连续。所以 $v$ 

> 续见 proofs/imp.condensation-sheaf.2.md
