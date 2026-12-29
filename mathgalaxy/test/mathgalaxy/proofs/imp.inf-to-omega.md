# 无穷公理 + 分离公理模式 $\implies \omega$ 存在
`imp.inf-to-omega` · 推出 · strong 边 · 根 `../`

`def.omega` 自然数与归纳集 + `ax.inf` 无穷公理 + `ax.sep` 分离公理模式 + `ax.ext` 外延公理 → `thm.omega` 自然数集存在

1. 由 `ax.inf` 取一个归纳集 $I$。称 $J \subseteq I$ 是**归纳的**，若 $\emptyset \in J$ 且 $\forall x (x \in J \to x \cup \{x\} \in J)$。
2. **不需要幂集公理**：`ax.sep` 的公式里本来就允许对集合量化，故可直接从 $I$ 里取出交（不用先把 $\mathcal{P}(I)$ 或归纳子集之族造出来）。令

$$\omega=\{x\in I:\forall J\,[(J\subseteq I\land\emptyset\in J\land(\forall y\in J,\ y\cup\{y\}\in J))\implies x\in J]\}$$

即 $\omega$ 是所有归纳子集的交。

> 续见 proofs/imp.inf-to-omega.2.md
