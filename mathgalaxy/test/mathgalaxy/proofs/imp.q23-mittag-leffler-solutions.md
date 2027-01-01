# 同主部逐点抵消与任意全纯修正
`imp.q23-mittag-leffler-solutions` · 推出 · strong 边 · 根 `../`

`thm.mittag-leffler` Mittag-Leffler 定理 + `def.entire-meromorphic` 亚纯函数 + `def.laurent-series` Laurent 级数 + `def.entire-function` 整函数 → `prop.mittag-leffler-solution-space` Mittag-Leffler 解的差

由 `thm.mittag-leffler` 存在一个解 $f_0$。由 `def.entire-meromorphic` 和 `def.laurent-series`，若 $f$ 也是解，则每个指定点 $a_k$ 附近的 $f-P_k$ 与 $f_0-P_k$ 均可全纯延拓，所以 $f-f_0$ 在该点可全纯延拓。其余点上本来全纯，得整个区域上的全纯函数 $g$。反之，$f_0+g$ 在所有非指定点全纯；每个指定点的非零主部保持 $P_k$，所以原极点未消失，仍是解。

若 $\Omega=\mathbb C$，全纯差 $g$ 由 `def.entire-function` 的定义为整函数。
