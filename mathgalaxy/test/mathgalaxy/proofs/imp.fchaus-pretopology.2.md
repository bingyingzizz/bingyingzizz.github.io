# 闭开分解的细化与拉回
`imp.fchaus-pretopology` · 推出 · strong 边 · 根 `../`

`prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `def.pretopology` 预拓扑 → `prop.fchaus-pretopology` 自由紧 Hausdorff 空间上的预拓扑

给定 $f:\beta J\to F$ 和覆盖分支 $F_i\to F$，拉回是闭开集 $U_i=f^{-1}(F_i)$。由 `prop.free-chaus-clopen`，有 $U_i\cong\beta(U_i\cap J)$，所以拉回仍在界内自由紧 Hausdorff 空间中。这些原像构成 $\beta J$ 的有限闭开分解，验证了覆盖的拉回公理。验证预拓扑公理只需沿覆盖分支作拉回。
