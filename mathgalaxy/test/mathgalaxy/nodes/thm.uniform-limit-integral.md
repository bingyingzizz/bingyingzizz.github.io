# 积分与极限交换　`thm.uniform-limit-integral`
一致收敛 $\implies$ 极限与积分可交换（Riemann 版）
layer 27 · 定理 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=thm.uniform-limit-integral)　·　[节点索引](../index.md)

设 $a<b$，每个实值函数 $f_n$ 在 $[a,b]$ 上 Riemann 可积，且 $f_n\rightrightarrows f$。则 $f$ 也 Riemann 可积，并且
$$\lim_{n\to\infty}\int_a^b f_n(x)\,\mathrm dx=\int_a^b f(x)\,\mathrm dx.$$
具体地，积分误差满足
$$\left|\int_a^b f_n-\int_a^b f\right|\le(b-a)\sup_{x\in[a,b]}|f_n(x)-f(x)|.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.uniform-limit-integral.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.uniform-limit-integral.4.md)

refs: J. Lebl, Basic Analysis I, v6.3, 6.2.4；W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorem 7.16（取积分变量本身为积分函数，得到 Riemann 积分情形）

> 说明见 `notes/thm.uniform-limit-integral.md`

引用：`thm.uniform-limit-integral`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
