# 比值判别法（最终控制与上下极限形式）　`prop.ratio-test-eventual`
正项级数相邻项之比最终不超过 q 小于 1 则收敛，最终不小于 1 则发散
layer 27 · 命题 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=prop.ratio-test-eventual)　·　[节点索引](../index.md)

设 $u_n>0$（$n\ge1$），记 $D_n=u_{n+1}/u_n$。

1. 若存在 $q\in(0,1)$ 与 $N$ 使 $D_n\le q$（$n\ge N$），则 $\sum u_n$ 收敛。
2. 若存在 $N$ 使 $D_n\ge1$（$n\ge N$），则 $\sum u_n$ 发散。
3. 若 $\limsup_{n\to\infty}D_n<1$，则 $\sum u_n$ 收敛；若 $\liminf_{n\to\infty}D_n>1$，则 $\sum u_n$ 发散。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.ratio-test-eventual.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.ratio-test-eventual.4.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

> 说明见 `notes/prop.ratio-test-eventual.md`

引用：`prop.ratio-test-eventual`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
