# 由闭集上的局部代表构造延拓
`imp.fine-flabby-soft` · 推出 · strong 边 · 根 `../`

`def.fine-sheaf` 细层 + `def.flabby-sheaf` 松弛层 + `def.soft-sheaf` 软层 + `prop.paracompact-closed-refinement` 闭加细 + `def.paracompact` 仿紧空间 → `prop.fine-flabby-soft` 松弛层与细层的软性

对闭集 $D$ 上的截面，在每点附近取环境开集上的代表，再补入 $X\setminus D$ 上的零截面，得到开覆盖。

**细层。** 取局部有限开加细 $(U_i)$，限制原代表为 $s_i$。取从属的自同态单位分解 $(\eta_i)$。因支集包含在 $U_i$ 中，$\eta_i(s_i)$ 在支集外为零，可以与零截面粘合到全空间。将这些延拓局部有限求和，在 $D$ 的每点取芽，由 $\sum_i\eta_i=1$ 得原截面的芽。

> 续见 proofs/imp.fine-flabby-soft.2.md
