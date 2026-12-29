# 向量丛上的联络与曲率　`def.vector-bundle-connection`　·　续页（第 2 页）
[在星图里打开](../#n=def.vector-bundle-connection)　·　第 1 页 [nodes/def.vector-bundle-connection.md](./def.vector-bundle-connection.md)

## 陈述（续）
设 $E\to B$ 是秩 $k$ 的实或复光滑向量丛，$\mathbb K$ 是相应的标量域。记 $\Omega^r(B;E)$ 为光滑的 $E$ 值 $r$ 次形式空间。**联络**是 $\mathbb K$ 线性映射 $\nabla:\Gamma(E)\to\Omega^1(B;E)$，满足
$$\nabla(fs)=\mathrm df\otimes s+f\nabla s$$
其中 $f$ 是光滑的 $\mathbb K$ 值函数，$s$ 是光滑截面。对 $\mathbb K$ 值 $r$ 次形式 $\alpha$，按
$$\nabla(\alpha\otimes s)=\mathrm d\alpha\otimes s+(-1)^r\alpha\wedge\nabla s$$
延拓为外协变微分。**曲率**记作 $F=\nabla^2$。
在局部标架 $e=(e_1,\ldots,e_k)$ 下，联络矩阵 $A$ 由 $\nabla e_j=\sum_i A^i{}_j\otimes e_i$ 定义。对系数列 $u$，外协变微分的坐标表达式为 $\mathrm du+A\wedge u$，其中矩阵相乘时用楔积乘各项。

> 续见 [nodes/def.vector-bundle-connection.3.md](./def.vector-bundle-connection.3.md)
