# 紧空间的有限子覆盖给出局部有限加细
`imp.chaus-cech-eq-h` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `thm.paracompact-cech-equals-sheaf` 仿紧空间上的 Čech 就是上同调 + `def.paracompact` 仿紧空间 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 → `prop.chaus-cech-eq-h` 紧 Hausdorff 上 Čech 就是上同调

紧 Hausdorff 空间的每个开覆盖都有有限子覆盖，因而有局部有限开加细。于是 $X$ 是仿紧 Hausdorff 空间。由 `thm.paracompact-cech-equals-sheaf`，对层 $M$ 给出第一式；对满足 $P(\emptyset)=0$ 的阿贝尔预层 $P$，其预层版本给出第二式。由 `prop.cech-as-colim` 及有限开覆盖在所有开覆盖中的共尾性，这两式左侧也可以只按有限开覆盖取滤过余极限。
