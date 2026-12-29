# 投影 $X\times[0,1]\to X$ 诱导上同调同构
`imp.homotopy-invariant-cohomology` · 推出 · strong 边 · 根 `../`

现在沿闭覆盖粘合。令 $Z = V \times [0, t_{m+1}]$，$Z_{1} = V \times [0, t_{m}]$，$Z_{2} = V \times [t_{m}, t_{m+1}]$，$Z_{12} = V \times \{t_{m}\}$。常值层限制到闭子空间仍是常值层，对 $Z = Z_{1} \cup Z_{2}$ 用 `prop.closed-cover-mayer-vietoris`，得系数为 $M$ 的正合列
$$H^{q-1}(Z_{1}) \oplus H^{q-1}(Z_{2}) \to H^{q-1}(Z_{12}) \to H^{q}(Z) \to H^{q}(Z_{1}) \oplus H^{q}(Z_{2}).$$
$Z_{2} \cong V \times I$，由 $P(q)$，$\pi^{*} : H^{q-1}(V) \to H^{q-1}(Z_{2})$ 是同构，故限制到截口 $Z_{12} \cong V$ 是同构。于是第一个箭头满，$H^{q}(Z) \to H^{q}(Z_{1}) \oplus H^{q}(Z_{2})$ 单。对 $m$ 归纳得 $\xi|_{V \times I} = 0$，故 $\xi$ 在 $x$ 处的芽为零。

**(c)** 由 (a)、(b)，以及各茎为零的层为零（`prop.sheaf-stalk-iso`），$R^{j}\pi_{*}M = 0$（$0 < j \le q$）。

> 续见 proofs/imp.homotopy-invariant-cohomology.6.md
