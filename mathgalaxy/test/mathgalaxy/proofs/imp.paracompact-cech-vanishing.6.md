# 按每点附近的有限多个分量选取加细
`imp.paracompact-cech-vanishing` · 推出 · strong 边 · 根 `../`

`def.paracompact` 仿紧空间 + `def.locally-finite-family` 局部有限族 + `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `thm.sheafification` 层化 + `def.cech-functor` Čech 函子 + `def.cech-complex` Čech 复形 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 → `lem.paracompact-cech-vanishing` 局部零预层的 Čech 消失

由 `prop.cech-as-colim`，$\check H^n(X,Q)$ 是各开覆盖的 Čech 上同调沿加细的滤过余极限。每个类由某个覆盖上的闭上链代表，在上述加细中变为零，故余极限为零。

> 局部有限性使每点附近只需同时处理有限多个分量。
