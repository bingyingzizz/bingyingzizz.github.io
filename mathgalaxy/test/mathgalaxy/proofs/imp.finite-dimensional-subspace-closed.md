# 在一组基下逐坐标取极限
`imp.finite-dimensional-subspace-closed` · 推出 · strong 边 · 根 `../`

`thm.norm-equiv-finite-dim` 有限维范数等价 + `prop.norm-equivalence-criteria` 等价范数的判据 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.complete-subspace` 度量子空间的完备性与闭性 → `prop.finite-dimensional-subspace-closed` 有限维子空间的闭性

零子空间显然完备。否则在 $F$ 中取一组有限基。由有限维范数等价，限制范数与坐标最大模范数等价。对后一范数的任一 Cauchy 列，各坐标都是标量柯西列，实数情形由柯西准则收敛，复数情形对实部、虚部分别应用它。用各坐标的极限组成 $F$ 中的向量。坐标只有有限个，取各误差界所需下标的最大值，即得最大模范数下的收敛。由等价范数的判据，限制范数也完备。再由 `prop.complete-subspace`，$F$ 在 $E$ 中闭。
