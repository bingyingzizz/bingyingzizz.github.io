# 按 $\sigma(i)=j$ 把置换展开分组
`imp.det-laplace` · 推出 · strong 边 · 根 `../`

`def.determinant` 行列式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `def.matrix-cofactor` 余子式与代数余子式 → `prop.det-laplace` Laplace 展开

固定 $i, j$。记 $c_{i} \in S_{n}$ 为把 $n$ 送到 $i$、并保持其余元素次序的循环，$\operatorname{sgn} c_{i} = (-1)^{n-i}$。这里将最后一项挪到第 $i$ 位恰好经过 $n-i$ 次相邻对换。满足 $\sigma(i) = j$ 的 $\sigma$ 恰可唯一写成 $\sigma = c_{j}\, \tau\, c_{i}^{-1}$，其中 $\tau$ 固定 $n$，可看作 $S_{n-1}$ 的元素。于是 $\operatorname{sgn}\sigma = (-1)^{i+j}\operatorname{sgn}\tau$，并且
$$\prod_{k \ne i} a_{k,\sigma(k)} = \prod_{m=1}^{n-1} (A_{ij})_{m,\tau(m)}.$$
因此
$$\det A = \sum_{j} a_{ij}\,(-1)^{i+j} \sum_{\tau \in S_{n-1}} \operatorname{sgn}\tau \prod_{m} (A_{ij})_{m,\tau(m)} = \sum_{j} a_{ij} C_{ij}.$$

> 续见 proofs/imp.det-laplace.3.md
