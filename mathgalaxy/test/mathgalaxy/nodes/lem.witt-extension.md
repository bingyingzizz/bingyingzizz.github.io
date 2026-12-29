# Witt 延拓引理　`lem.witt-extension`
Witt 延拓引理：非退化子空间上的等距可延拓
layer 27 · 引理 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=lem.witt-extension)　·　[节点索引](../index.md)

设 $N$ 是有限维非退化对称双线性空间，$\operatorname{char}K\ne2$，$A\subseteq N$ 是非退化子空间。若 $\sigma:A\to N$ 是到 $\sigma(A)$ 的等距，则 $\sigma$ 可延拓为 $N$ 的等距。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.witt-cancellation`](../nodes/thm.witt-cancellation.md) Witt 消去定理

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.witt-extension.2.md)

refs: J. Voight, Quaternion Algebras, Theorem 4.2.22(b)；P. L. Clark, Quadratic Forms, Chapter I: Witt’s Theory, Theorem 22 (nondegenerate subspace case)

## 说明
先在少一维的子空间上延拓，再只调整其像的正交补。这样调整最后一个方向时，已经匹配的向量保持不动。

引用：`lem.witt-extension`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
