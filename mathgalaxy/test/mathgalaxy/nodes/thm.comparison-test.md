# 比较判别法　`thm.comparison-test`
比较判别法
layer 26 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.comparison-test)　·　[节点索引](../index.md)

设 $0 \le a_n \le b_n$ 对充分大的 $n$ 成立。则

- $\sum b_n$ 收敛 $\implies$ $\sum a_n$ 收敛；
- $\sum a_n$ 发散 $\implies$ $\sum b_n$ 发散。

**极限形式**：若 $a_n, b_n > 0$ 且 $\dfrac{a_n}{b_n} \to L$，则 $L \in (0, +\infty)$ 时两者**同敛散**；$L = 0$ 时由 $\sum b_n$ 收敛推出 $\sum a_n$ 收敛。

## 为什么成立（入边，证明在 proofs/）
- [`def.series`](../nodes/def.series.md) 级数收敛 + [`thm.monotone-convergence`](../nodes/thm.monotone-convergence.md) 单调有界定理：非负项级数 + 单调有界 $\implies$ 比较判别法　[proofs/imp.comparison-test.md](../proofs/imp.comparison-test.md)

- …另有入边，续页见 [第 2 页](./thm.comparison-test.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.comparison-test.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.5.16

> 说明见 `notes/thm.comparison-test.md`

引用：`thm.comparison-test`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
