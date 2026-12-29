# 条件收敛　`def.conditional-convergence`
条件收敛
layer 23 · 定义 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=def.conditional-convergence)　·　[节点索引](../index.md)

称实或复级数 $\sum a_n$ **条件收敛**，当且仅当它收敛，但 $\sum |a_n|$ 发散。

## 为什么成立（入边，证明在 proofs/）
- [`def.real`](../nodes/def.real.md) 实数系 ℝ：用到了定义 实数系 ℝ　[proofs/dep.5f3-real-conditional-convergence.md](../proofs/dep.5f3-real-conditional-convergence.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.conditional-convergence.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.5.14

- …另有入边，续页见 [第 2 页](./def.conditional-convergence.2.md)

## 说明
例如交错调和级数 $\sum_{n\ge1}(-1)^{n-1}/n$ 满足 `thm.leibniz-alternating-series` 的条件，取绝对值后却是 `thm.p-series` 中 $p=1$ 的发散级数。原级数的和见 `thm.abel-endpoint`。条件收敛的实级数重排后可能改变和，见 `thm.riemann-rearrangement`。

引用：`def.conditional-convergence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
