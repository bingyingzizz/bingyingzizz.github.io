# 交错级数的 Leibniz 判别法　`thm.leibniz-alternating-series`
项单调趋于零的交错级数收敛，且余项不超过首个舍去项
layer 31 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.leibniz-alternating-series)　·　[节点索引](../index.md)

设实数列 $(b_n)_{n\ge1}$ 单调不增且 $b_n\to0$。则交错级数 $\sum_{n=1}^{\infty}(-1)^{n-1}b_n$ 收敛。记其和为 $S$，部分和为 $S_N$，则对每个 $N\ge1$ 有

$$\lvert S-S_N\rvert\le b_{N+1}.$$

## 为什么成立（入边，证明在 proofs/）
- [`thm.abel-dirichlet-series`](../nodes/thm.abel-dirichlet-series.md) Abel–Dirichlet 判别法：用 Dirichlet 判别法证明收敛，再将余项两两配对　[proofs/imp.leibniz-alternating-series.md](../proofs/imp.leibniz-alternating-series.md)

- …另有入边，续页见 [第 2 页](./thm.leibniz-alternating-series.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.leibniz-alternating-series.3.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

引用：`thm.leibniz-alternating-series`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
