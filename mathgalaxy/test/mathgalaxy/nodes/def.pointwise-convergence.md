# 逐点收敛　`def.pointwise-convergence`
逐点收敛
layer 21 · 定义 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=def.pointwise-convergence)　·　[节点索引](../index.md)

设 $X$ 是集合，$(Y,d)$ 是度量空间，$f_n,f:X\to Y$。若对每个固定的 $x\in X$，序列 $(f_n(x))$ 都收敛到 $f(x)$，则称 $(f_n)$ **逐点收敛**到 $f$。也就是说，

$$\forall x\in X,\ \forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall n\ge N:\quad d(f_n(x),f(x))<\varepsilon.$$

实值函数取通常距离 $d(f_n(x),f(x))=|f_n(x)-f(x)|$，此时逐点收敛就是在每一点取数列极限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.pointwise-convergence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.pointwise-convergence.3.md)

refs: V. Vatter, Advanced Calculus II, Def. 4.1.1, p. 1（度量空间值）；J. Lebl, Basic Analysis I, v6.3, 6.1.1, 6.1.5（实值情形）

> 说明见 `notes/def.pointwise-convergence.md`

引用：`def.pointwise-convergence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
