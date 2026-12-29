# 比值比较判别法　`prop.ratio-comparison-test`
相邻项比值受另一正项级数控制时的比较判别
layer 27 · 命题 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=prop.ratio-comparison-test)　·　[节点索引](../index.md)

设 $u_n>0$、$v_n>0$（$n\ge1$），且存在 $N\ge1$，使对一切 $n\ge N$ 有

$$\frac{u_{n+1}}{u_n}\le\frac{v_{n+1}}{v_n}.$$

则：若 $\sum v_n$ 收敛，则 $\sum u_n$ 收敛；若 $\sum u_n$ 发散，则 $\sum v_n$ 发散。

## 为什么成立（入边，证明在 proofs/）
- [`thm.series-linearity`](../nodes/thm.series-linearity.md) 收敛级数的线性组合 + [`thm.comparison-test`](../nodes/thm.comparison-test.md) 比较判别法：利用两通项之比的单调性作比较　[proofs/imp.ratio-comparison-test.md](../proofs/imp.ratio-comparison-test.md)

- …另有入边，续页见 [第 2 页](./prop.ratio-comparison-test.2.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

引用：`prop.ratio-comparison-test`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
