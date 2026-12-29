# Steinitz 交换引理　`thm.steinitz`
Steinitz 交换引理
layer 19 · 定理 · 向量空间与基 · 抽象代数
[在星图里打开](../#n=thm.steinitz)　·　[节点索引](../index.md)

设 $V$ 是 $K$-向量空间，$S = (v_1, \ldots, v_n)$ 线性无关，$T = (w_1, \ldots, w_m)$ 生成 $V$。则

- $n \le m$；
- 可以从 $T$ 中**删去** $n$ 个向量、换入 $S$ 的全部向量，得到的 $m$ 个向量仍生成 $V$。特别地，$V$ 有一组有限基，它包含 $S$ 的全部向量，其余向量取自 $T$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.steinitz.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.steinitz.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 2.22, 2.30–2.32, pp. 35, 40–41（原书实、复数域的交换证明和基的构造；本处证明适用于任意域）

## 说明
交换按生成表中的位置进行，允许生成表有重复项。有限维时，比较两组基的长度只需把它们的角色交换一次。

引用：`thm.steinitz`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
