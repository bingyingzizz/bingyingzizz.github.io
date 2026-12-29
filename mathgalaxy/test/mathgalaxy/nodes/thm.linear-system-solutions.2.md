# 线性方程组的解结构　`thm.linear-system-solutions`　·　续页（第 2 页）
[在星图里打开](../#n=thm.linear-system-solutions)　·　第 1 页 [nodes/thm.linear-system-solutions.md](./thm.linear-system-solutions.md)

## 陈述（续）
设 $K$ 为域， $A \in M_{m \times n}(K)$、$b \in K^{m}$，考虑方程组 $Ax = b$。

- **有解** $\iff$ $b\in\operatorname{Col}(A)$（即 $b$ 属于矩阵乘法所定义的线性映射的像）$\iff$ $\operatorname{rank} A = \operatorname{rank}(A \mid b)$（把 $b$ 添成第 $n+1$ 列）；
- 有解时，解集是**仿射子空间**

$$x_0 + \ker A = \{\, x_0 + u : u \in \ker A \,\}$$

其中 $x_0$ 是任一特解；解集是核的一次平移，其仿射维数是 $n - \operatorname{rank} A$；
- 齐次方程组 $Ax = 0$ 的解空间就是 $\ker A$，维数 $= n - \operatorname{rank} A$。

> 续见 [nodes/thm.linear-system-solutions.3.md](./thm.linear-system-solutions.3.md)
