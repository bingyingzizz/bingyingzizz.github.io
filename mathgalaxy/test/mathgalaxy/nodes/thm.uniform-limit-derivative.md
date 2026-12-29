# 导数与极限交换　`thm.uniform-limit-derivative`
导数一致收敛且函数值在一点收敛时的求导定理
layer 31 · 定理 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=thm.uniform-limit-derivative)　·　[节点索引](../index.md)

设 $a<b$，实值函数 $f_n$ 在 $[a, b]$ 上可导（端点取单侧导数）、$f_n'$ 都连续，且

- $f_n' \rightrightarrows g$（**导数**一致收敛），
- 至少有一个点 $x_0\in[a,b]$ 处 $f_n(x_0)$ 收敛。

则 $f_n$ 一致收敛到某 $f$，$f$ 在 $[a,b]$ 上可导（端点取单侧导数），且

$$f' = g$$

也就是求导与取极限可以交换：$\bigl( \lim_n f_n \bigr)' = \lim_n f_n'$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.uniform-limit-derivative.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./thm.uniform-limit-derivative.6.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorem 7.17（原书不要求导数连续。此处在导数连续的条件下用中值定理比较差商）

> 说明见 `notes/thm.uniform-limit-derivative.md`

引用：`thm.uniform-limit-derivative`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
