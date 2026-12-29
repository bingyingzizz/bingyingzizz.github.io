# 绝对一致收敛　`def.absolute-uniform-convergence`
逐项取绝对值后的函数项级数一致收敛
layer 23 · 定义 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=def.absolute-uniform-convergence)　·　[节点索引](../index.md)

设 $u_n$ 是集合 $X$ 上的实值或复值函数。若级数 $\sum|u_n(x)|$ 的部分和在 $X$ 上一致收敛，则称 $\sum u_n$ 在 $X$ 上**绝对一致收敛**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.absolute-uniform-convergence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.absolute-uniform-convergence.4.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Definition 7.7（对模的级数应用一致收敛的定义）及 Theorem 7.10（可求和的控制列给出充分条件）

## 说明
这与存在可求和的数项控制列有区别。例如在正整数集上令 $u_n(n)=1/n$，其他点取零。模的级数在第 $N$ 项以后的尾和处处不超过 $1/(N+1)$，但任意控制列都满足 $M_n\ge1/n$，故其和发散。

引用：`def.absolute-uniform-convergence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
