# 测度的基本性质　`prop.measure-basic`
测度的单调性、次可加性与两种连续性
layer 21 · 命题 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=prop.measure-basic)　·　[节点索引](../index.md)

所属主题 · [测度](./def.measure.md)

设 $(X, \mathcal{M}, \mu )$ 是测度空间，以下集合都取自 $\mathcal{M}$。

- **(a) 单调**：$E \subseteq F \implies \mu(E) \le \mu(F)$
- **(b) 次可加**：$\mu( \bigcup_j E_j ) \le \sum_j \mu(E_j)$（不要求不交）
- **(c) 下连续**：$E_1 \subseteq E_2 \subseteq \cdots \implies \mu( \bigcup_j E_j ) = \lim_{j\to\infty} \mu(E_j)$
- **(d) 上连续**：$\mu(E_1) < \infty, \quad  E_1 \supseteq E_2 \supseteq \cdots \implies \mu( \bigcap_j E_j ) = \lim_{j\to\infty} \mu(E_j)$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.measure-basic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.measure-basic.3.md)

refs: Halmos, Measure Theory, §9；Folland, Real Analysis, 2nd ed., Theorem 1.8

> 说明见 `notes/prop.measure-basic.md`

引用：`prop.measure-basic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
