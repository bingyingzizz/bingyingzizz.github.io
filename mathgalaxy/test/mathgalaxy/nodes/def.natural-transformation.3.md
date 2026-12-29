# 自然变换　`def.natural-transformation`　·　续页（第 3 页）
[在星图里打开](../#n=def.natural-transformation)　·　第 1 页 [nodes/def.natural-transformation.md](./def.natural-transformation.md)　·　上一页 [nodes/def.natural-transformation.2.md](./def.natural-transformation.2.md)

## 陈述（续）
设 $F, G : \mathcal{C} \to \mathcal{D}$ 是两个函子。从 $F$ 到 $G$ 的**自然变换** $\alpha : F \implies G$ 是一族态射

$$\alpha_X : F(X) \to G(X) \qquad (X \in \mathcal{C})$$

使得对每条 $f : X \to Y$，方块交换：

$$G(f) \circ \alpha_X = \alpha_Y \circ F(f)$$

每个 $\alpha_X$ 都是同构时，$\alpha$ 叫**自然同构**，记 $F \cong G$。

> 续见 [nodes/def.natural-transformation.4.md](./def.natural-transformation.4.md)
