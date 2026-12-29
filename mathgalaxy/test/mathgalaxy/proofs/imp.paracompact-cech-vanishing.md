# 按每点附近的有限多个分量选取加细
`imp.paracompact-cech-vanishing` · 推出 · strong 边 · 根 `../`

`def.paracompact` 仿紧空间 + `def.locally-finite-family` 局部有限族 + `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `thm.sheafification` 层化 + `def.cech-functor` Čech 函子 + `def.cech-complex` Čech 复形 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 → `lem.paracompact-cech-vanishing` 局部零预层的 Čech 消失

**截面局部为零。** 由 `thm.sheafification`，层化是把 `def.cech-functor` 作用两次，而 $Q^\sharp=0$。任一截面 $s\in Q(U)$ 与零在第二次构造中相等，故在 $U$ 的某个开覆盖上，它们在第一次构造中的像相等。对该覆盖的每个成员再取开覆盖，$s$ 在各小开集上的限制在 $Q$ 中就等于零。

> 续见 proofs/imp.paracompact-cech-vanishing.2.md
