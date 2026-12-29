# 可数覆盖诱导的外测度　`prop.outer-measure-induced`
从 $\mathcal{E}$ 上的 $\rho$ 诱导出一个外测度
layer 21 · 命题 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=prop.outer-measure-induced)　·　[节点索引](../index.md)

设 $\emptyset\in\mathcal E\subseteq\mathcal P(X)$，$\rho:\mathcal E\to[0,+\infty]$ 且 $\rho(\emptyset)=0$。则

$$\mu^*(A)=\inf\left\{\sum_{j=1}^\infty\rho(E_j):E_j\in\mathcal E,\ A\subseteq\bigcup_j E_j\right\}$$

定义了 $X$ 上的外测度。若无这样的可数覆盖，约定下确界为正无穷。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.outer-measure-induced.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.outer-measure-induced.3.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §2.2.2, p. 12（原文假定全集可被可数覆盖）；Halmos, Measure Theory, §11；Folland, Real Analysis, §1.4

> 说明见 `notes/prop.outer-measure-induced.md`

引用：`prop.outer-measure-induced`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
