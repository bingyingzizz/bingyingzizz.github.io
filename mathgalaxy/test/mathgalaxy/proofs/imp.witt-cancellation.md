# 先把两份共同因子逐点对齐
`imp.witt-cancellation` · 推出 · strong 边 · 根 `../`

`lem.witt-extension` Witt 延拓引理 + `def.form-isometry` 双线性空间的等距同构 → `thm.witt-cancellation` Witt 消去定理

记 $V_1=U\perp W_1$、$V_2=U^\prime\perp W_2$，其中 $W_1,W_2$ 是 $W$ 的两份拷贝，$j:W_1\to W_2$ 是指定的等距同构。给定等距同构 $f:V_1\to V_2$，映射 $f|_{W_1}\circ j^{-1}$ 的定义域是 $V_2$ 中的非退化子空间 $W_2$。由 Witt 延拓引理，它延拓为 $V_2$ 的等距同构 $F$。

令 $g=F^{-1}\circ f$。对 $w\in W_1$ 有 $g(w)=j(w)$。由于 $g$ 是保配对的双射，它将 $W_1$ 的正交补映到 $W_2$ 的正交补。第一边的正交补恰为 $U$，因为与 $W_1$ 正交的向量在 $W_1$ 中的分量与整个 $W_1$ 正交，由非退化性该分量为零。另一边同理，故 $g$ 限制为 $U$ 到 $U^\prime$ 的等距同构。
