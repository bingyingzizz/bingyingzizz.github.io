# 利用区间链加细计算差分
`imp.cech-interval-vanishing` · 推出 · strong 边 · 根 `../`

`prop.constant-sheaf-top` 拓扑空间上的常层就是离散空间的层 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `prop.cech-ordered-comparison` 有序 Čech 复形 + `lem.lebesgue-number` Lebesgue 数引理 → `prop.cech-interval-vanishing` 区间上没有高阶 Čech 上同调

$A^{r+1}\to A^r$ 两项，映射为 $(a_k)\mapsto(a_{k+1}-a_k)$。对 $(b_k)$ 取 $a_0=0$、$a_{k+1}=a_k+b_k$ 即得原像，故该固定覆盖的 Čech 复形的正次上同调为零。每个覆盖都可加细到这种覆盖，由 `prop.cech-as-colim`，沿开覆盖的加细取余极限即得正次消失。负次由复形集中在非负次数直接得到。
