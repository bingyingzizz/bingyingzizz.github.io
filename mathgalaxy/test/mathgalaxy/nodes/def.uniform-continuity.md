# 一致连续　`def.uniform-continuity`
一致连续
layer 21 · 定义 · 连续与紧性 · 数学分析+拓扑学
[在星图里打开](../#n=def.uniform-continuity)　·　[节点索引](../index.md)

特例 · [Lipschitz 映射](./def.lipschitz.md)
进一步的特例 · [压缩映射](./def.contraction.md)

设 $(X,d)$ 和 $(Y,\rho)$ 是度量空间。称映射 $f:X\to Y$ **一致连续**，若
$$\forall\,\varepsilon>0\quad\exists\,\delta>0\quad\forall\,x,x'\in X,\quad
d(x,x')<\delta\ \Longrightarrow\ \rho(f(x),f(x'))<\varepsilon.$$
在实数的子集上使用通常的距离 $d(x,x')=|x-x'|$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.uniform-continuity.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.uniform-continuity.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 3.4.1 (real case)；W. Rudin, Principles of Mathematical Analysis, 3rd ed., Definition 4.18

> 说明见 `notes/def.uniform-continuity.md`

引用：`def.uniform-continuity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
