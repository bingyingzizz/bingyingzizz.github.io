# Lie 代数　`def.lie-algebra`　·　续页（第 2 页）
[在星图里打开](../#n=def.lie-algebra)　·　第 1 页 [nodes/def.lie-algebra.md](./def.lie-algebra.md)

## 陈述（续）
**在说什么**：Lie 代数用双线性括号描述无穷小对称。一个重要例子是 Lie 群在单位元处的切空间，括号由左不变向量场给出。

**Lie 代数**是实向量空间 $\mathfrak{g}$ 连同一个双线性映射

$$[\cdot,\cdot] : \mathfrak{g} \times \mathfrak{g} \longrightarrow \mathfrak{g},$$

满足两条：

1. **反称**：$[X,Y] = -[Y,X]$（等价于 $[X,X] = 0$）；
2. **Jacobi 恒等式**：$[X,[Y,Z]] + [Y,[Z,X]] + [Z,[X,Y]] = 0$。

$\dim\mathfrak{g}$ 叫 Lie 代数的维数。对括号封闭的子空间叫 **Lie 子代数**；若还满足 $[\mathfrak{g},\mathfrak{h}] \subseteq \mathfrak{h}$ 叫 **Lie 理想**。保括号的线性映射叫 **Lie 代数同态**。

> 续见 [nodes/def.lie-algebra.3.md](./def.lie-algebra.3.md)
