# 单调类　`def.monotone-class`
单调类
layer 1 · 定义 · 集合族与 σ-代数 · 实变函数+数学分析
[在星图里打开](../#n=def.monotone-class)　·　[节点索引](../index.md)

称 $\mathfrak A\subseteq\mathcal P(X)$ 为单调类，若对每列 $E_1,E_2,\ldots\in\mathfrak A$ 都有

$$E_j\nearrow E\implies E\in\mathfrak A,\qquad E_j\searrow E\implies E\in\mathfrak A.$$

这里递增列的极限为并集，递减列的极限为交集。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.monotone-class.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.monotone-class.3.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §3.2.1, p. 22；William G. Faris, course notes measure.pdf (December 2006),§2.2.1, p. 2

## 说明
空族中没有可供检验的序列，因此也是单调类。单调类与集合环的关系见 `thm.ring-monotone-sigma`。由集合代数生成的情形见 `cor.algebra-monotone-class`。

引用：`def.monotone-class`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
