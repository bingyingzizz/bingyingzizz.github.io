# 取两两不交的闭开加细
`imp.stone-acyclic` · 推出 · strong 边 · 根 `../`

`prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.chaus-cech-eq-h` 紧 Hausdorff 上 Čech 就是上同调 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 → `prop.stone-acyclic` Stone 空间上的上同调为零

由 `prop.chaus-cech-eq-h`，$S$ 的层上同调等于 Čech 上同调。由 `prop.cech-as-colim`，后者按开覆盖的细化取余极限。
由 `prop.stone-clopen-refinement`，每个开覆盖都有有限两两不交的闭开细化 $(S_k)$。
对此细化，含不同指标的交为空，空集上的截面群为零。未归一化 Čech 复形每次只余常指标元组的分量，均为 $\prod_k M(S_k)$。第 $n$ 次微分是 $\sum_{i=0}^{n+1}(-1)^i$ 倍恒等，即偶次为零、奇次为恒等，故该固定覆盖的 Čech 复形的正次上同调为零。
这样每个正次类都在某个细化下化为零，故余极限为零；负次由复形集中在非负次也为零。∎
