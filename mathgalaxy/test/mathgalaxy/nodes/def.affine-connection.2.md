# 仿射联络　`def.affine-connection`　·　续页（第 2 页）
[在星图里打开](../#n=def.affine-connection)　·　第 1 页 [nodes/def.affine-connection.md](./def.affine-connection.md)

## 陈述（续）
**在做什么**：规定「把一个向量沿某个方向搬运时怎么变」—— 有了这条规则才能对向量场求导，进而谈加速度、测地线与曲率。

设 $M$ 是光滑流形，$\mathfrak{X}(M)$ 是光滑向量场的集合。**仿射联络**（线性联络）是一个映射

$$\nabla : \mathfrak{X}(M)\times\mathfrak{X}(M)\longrightarrow\mathfrak{X}(M),\qquad (X,Y)\longmapsto\nabla_{X}Y ,$$

满足三条：

1. 对第一个变元 $C^{\infty}(M)$-线性：$\nabla_{fX+gY}Z = f\,\nabla_{X}Z+g\,\nabla_{Y}Z$；
2. 对第二个变元 $\mathbb{R}$-线性：$\nabla_{X}(aY+bZ) = a\,\nabla_{X}Y+b\,\nabla_{X}Z$；
3. **Leibniz 律**：$\nabla_{X}(fY) = (Xf)\,Y+f\,\nabla_{X}Y$。

> 续见 [nodes/def.affine-connection.3.md](./def.affine-connection.3.md)
