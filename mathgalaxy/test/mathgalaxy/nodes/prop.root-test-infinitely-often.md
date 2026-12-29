# 根值判别法的发散准则（无穷多项）　`prop.root-test-infinitely-often`
非负项级数若有无穷多个 n 次方根不小于 1 则发散
layer 24 · 命题 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=prop.root-test-infinitely-often)　·　[节点索引](../index.md)

设 $u_n\ge0$，记 $C_n=\sqrt[n]{u_n}$。若有无穷多个 $n$ 使 $C_n\ge1$，则 $\sum u_n$ 发散。

## 为什么成立（入边，证明在 proofs/）
- [`thm.series-term-zero`](../nodes/thm.series-term-zero.md) 级数收敛的必要条件：利用通项不趋于零判别发散　[proofs/imp.root-test-infinitely-often.md](../proofs/imp.root-test-infinitely-often.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

- …另有入边，续页见 [第 2 页](./prop.root-test-infinitely-often.2.md)

## 说明
`thm.root-test` 的发散结论要求上极限严格大于 $1$；$u_n=1$ 时上极限等于 $1$，那条结论不适用，而本命题适用。收敛一侧见 `thm.root-test`。

引用：`prop.root-test-infinitely-often`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
