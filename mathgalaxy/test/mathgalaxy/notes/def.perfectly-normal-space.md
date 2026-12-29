# 完美正规空间　`def.perfectly-normal-space`　·　说明
根 `../`

取补可将第二个条件改写为每个开集都是 $F_\sigma$ 集，即可数个闭集的并。零点集刻画见 `prop.perfectly-normal-zero`。

**正规但不完美正规的例子。** 给不可数离散空间 $D$ 添一点 $\infty$，仍让 $D$ 中各点孤立，并以余有限集作为 $\infty$ 的开邻域（只取包含 $\infty$ 的那些）。任一开覆盖中，含 $\infty$ 的一个成员只漏掉有限多个点，故空间紧。每个 $x\in D$ 都能用 $\{x\}$ 和它的补集与其余点分开，故空间 Hausdorff，由 `prop.compact-hausdorff-normal` 得正规。然而 $\infty$ 的可数多个开邻域之交至多漏掉可数多个点，不可能等于闭集 $\{\infty\}$。
