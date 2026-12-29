# 几乎处处　`def.ae`
几乎处处
layer 22 · 定义 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=def.ae)　·　[节点索引](../index.md)

特例 · [几乎处处收敛](./def.ae-convergence.md)

设 $(X,\mathcal M,\mu)$ 为测度空间。若存在 $E\in\mathcal M$ 满足 $\mu(E)=0$，且对每个 $x\in X\setminus E$ 都有 $P(x)$，就称 $P$ **几乎处处成立**，简记为 a.e.

例如 $f=g$ 几乎处处表示 $\{x:f(x)\ne g(x)\}$ 包含在某个可测零集中。$f_n\to f$ 几乎处处表示在某个可测零集之外处处收敛到 $f$，见 `def.ae-convergence`。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.ae.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.ae.3.md)

refs: R. Weikard, Real Analysis (2024-03-25), §1.1.14, The notion of almost everywhere

## 说明
不完备测度空间里，异常集本身可能不可测。若异常集可测，则上述条件等价于它的测度为零。特别地，对两个实值可测函数，$\{x:f(x)\ne g(x)\}$ 可测。

在 $L^p$ 中，几乎处处相等的可测函数代表同一个元素。

引用：`def.ae`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
