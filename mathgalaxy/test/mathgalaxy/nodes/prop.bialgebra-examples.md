# 双代数的例子　`prop.bialgebra-examples`
加法与乘法给出的两个交换双代数
layer 23 · 命题 · 范畴里的代数结构 · 范畴论
[在星图里打开](../#n=prop.bialgebra-examples)　·　[节点索引](../index.md)

所属主题 · [幺半群对象](./def.monoid-object.md)

设 $k$ 为交换含幺环。在交换、含幺且结合的 $k$-代数与保幺同态所成范畴的反范畴中，幺半群对象对应交换 $k$-双代数。下面两组余乘和余单位分别给出这种结构：
$$k[t]:\quad\Delta(t)=t\otimes1+1\otimes t,\quad\varepsilon(t)=0,$$
$$k[t,t^{-1}]:\quad\Delta(t)=t\otimes t,\quad\varepsilon(t)=1.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.bialgebra-examples.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 1.50, p. 30 （习题列出两种余乘，这里限定交换代数并补出余单位）

## 说明
在交换代数范畴中，余积是张量积。若把所有结合代数都纳入，余积通常是自由积，不能把反范畴中的笛卡尔积直接当成张量积。

引用：`prop.bialgebra-examples`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
