# 奇异值的变分刻画　`cor.singular-minmax`
奇异值的变分刻画
layer 43 · 推论 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=cor.singular-minmax)　·　[节点索引](../index.md)

所属主题 · [奇异值分解](./thm.svd.md)

设实或复 $m\times n$ 矩阵 $A$ 的奇异值按降序排列为 $\sigma_1\ge\cdots\ge\sigma_{\min(m,n)}$。对 $1\le k\le\min(m,n)$ 有 $\sigma_k=\max_{\dim S=k}\min_{0\ne x\in S}\|Ax\|/\|x\|$，其中 $S$ 是定义域的子空间。

## 为什么成立（入边，证明在 proofs/）
- [`thm.courant-fischer`](../nodes/thm.courant-fischer.md) Courant–Fischer 极小极大原理 + [`thm.svd`](../nodes/thm.svd.md) 奇异值分解：对平方范数应用极小极大原理　[proofs/imp.singular-minmax.md](../proofs/imp.singular-minmax.md)

- …另有入边，续页见 [第 2 页](./cor.singular-minmax.2.md)

refs: Horn–Johnson, Matrix Analysis, 2nd ed., §7.3, singular values

引用：`cor.singular-minmax`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
