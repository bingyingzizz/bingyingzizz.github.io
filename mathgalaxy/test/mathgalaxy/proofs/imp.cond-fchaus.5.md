# 用自由测试对象上的相容族延拓层
`imp.cond-fchaus` · 推出 · strong 边 · 根 `../`

`prop.fchaus-sheaf` 自由紧 Hausdorff 空间上层的判据 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `cor.chaus-free-presentation` 紧 Hausdorff 空间的自由表示 + `prop.condensed-criterion` 凝聚态集的刻画 + `prop.free-projective` 自由紧 Hausdorff 空间的投射性 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 → `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层

**有限不交并。** 对 $u:F\to\coprod_i S_i$，各 $F_i=u^{-1}(S_i)$ 为闭开块。若 $F=\beta I$，由 `prop.free-chaus-clopen`，$F_i\cong\beta(I\cap F_i)$，故各块也自由。给定各 $E(S_i)$ 中的族，在 $u|_{F_i}$ 上取值，再用 $A(F)=\prod_i A(F_i)$ 唯一拼合。分块与预合成相容，所得相容族

> 续见 proofs/imp.cond-fchaus.6.md
