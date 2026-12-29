# 同伦不变性　`thm.homotopy-invariance`　·　续页（第 2 页）
[在星图里打开](../#n=thm.homotopy-invariance)　·　第 1 页 [nodes/thm.homotopy-invariance.md](./thm.homotopy-invariance.md)

## 陈述（续）
设 $X, Y$ 是拓扑空间，$f, g : X \to Y$ 连续且**同伦**：存在连续 $F : X \times [0,1] \to Y$ 使 $F(\cdot, 0) = f$、$F(\cdot, 1) = g$。则对每个 $n$，

$$f_{*} = g_{*} : H_{n}(X) \to H_{n}(Y).$$

推论：同伦等价的空间有同构的同调群（同调是**同伦不变量**）。特别地，若 $X$ 形变收缩到 $A$，则包含映射与收缩在同调上诱导互逆的同构。

更具体地，$F$ 给出从 $f_{\#}$ 到 $g_{\#}$ 的链同伦 $P$，满足 $\partial P+P\partial=g_{\#}-f_{\#}$。若子集 $A\subseteq X$ 含有奇异单形 $\sigma$ 的像，则 $P\sigma$ 中各奇异单形的像都落在 $F(A\times[0,1])$ 中。

> 续见 [nodes/thm.homotopy-invariance.3.md](./thm.homotopy-invariance.3.md)
