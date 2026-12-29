# 比值判别法（d'Alembert）　`thm.ratio-test`
比值判别法：$\lim a_{n+1}/a_n$ 与收敛性
layer 29 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.ratio-test)　·　[节点索引](../index.md)

一般结论 · [Kummer 判别法](./thm.kummer.md)

设 $a_n>0$，$q=\lim_{n\to\infty}\frac{a_{n+1}}{a_n}$（极限可以为 $+\infty$）。则
1. $q<1$ 时 $\sum a_n$ 收敛；
2. $q>1$ 时 $\sum a_n$ 发散；
3. $q=1$ 时判别法失效（收敛、发散都可能）。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.exp-convergence`](../nodes/prop.exp-convergence.md) 指数级数在全平面绝对收敛
- ⇒ [`lem.flat-matrix-system`](../nodes/lem.flat-matrix-system.md) 平坦矩阵方程的整体解

- …另有出边，续页见 [第 4 页](./thm.ratio-test.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.ratio-test.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.5.19；Knopp, Theory and Application of Infinite Series

> 说明见 `notes/thm.ratio-test.md`

引用：`thm.ratio-test`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
