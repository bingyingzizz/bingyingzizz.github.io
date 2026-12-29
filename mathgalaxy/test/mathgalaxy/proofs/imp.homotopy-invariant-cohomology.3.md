# 投影 $X\times[0,1]\to X$ 诱导上同调同构
`imp.homotopy-invariant-cohomology` · 推出 · strong 边 · 根 `../`

记 $I = [0,1]$，$\pi : X \times I \to X$ 为投影，$M$ 兼指各空间上的常值层。由 `prop.inverse-image-constant-sheaf`，逆像保持常值层，且此识别对群运算自然。以下拉回用 `prop.cohomology-functoriality` 构造。先后拉回时可依次选取内射替代，比较映射的复合仍代表复合拉回，故由选择无关性得到函子性。对 $q$ 归纳证明断言 $P(q)$：**对任意空间 $X$，$\pi^{*} : H^{j}(X, M) \to H^{j}(X \times I, M)$ 在 $j < q$ 时是同构。**

$P(1)$：$I$ 连通，且由 `prop.constant-sheaf-top`，常层截面为局部常值函数。这里可将该命题的开覆盖构造限制到给定空间的开集景，因为每个开集的开覆盖与各交集仍在此景中。故 $X \times I$ 上的局部常值函数就是 $X$ 上的局部常值函数与 $\pi$ 的复合。同理 $\pi_{*} M = M$。

设 $P(q)$ 成立（$q \ge 1$），证次数 $q$。

> 续见 proofs/imp.homotopy-invariant-cohomology.4.md
