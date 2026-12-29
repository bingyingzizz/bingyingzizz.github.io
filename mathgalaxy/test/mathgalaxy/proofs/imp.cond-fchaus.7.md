# 用自由测试对象上的相容族延拓层
`imp.cond-fchaus` · 推出 · strong 边 · 根 `../`

`prop.fchaus-sheaf` 自由紧 Hausdorff 空间上层的判据 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `cor.chaus-free-presentation` 紧 Hausdorff 空间的自由表示 + `prop.condensed-criterion` 凝聚态集的刻画 + `prop.free-projective` 自由紧 Hausdorff 空间的投射性 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 → `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层

**恢复原层。** 由 `cor.chaus-free-presentation`，每个 $S$ 都有自由表示 $Q\rightrightarrows P\to S$，具体是用 `prop.chaus-quotient-of-free` 分别覆盖 $S$ 和核对，且由 `prop.free-chaus-clopen` 有 $|\beta I|\le 2^{2^{|I|}}<\kappa$。任一凝聚态集 $X$ 在 $S$ 上的值都是 

> 续见 proofs/imp.cond-fchaus.8.md
