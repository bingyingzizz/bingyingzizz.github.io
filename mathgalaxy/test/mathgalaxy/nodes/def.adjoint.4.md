# 伴随函子　`def.adjoint`　·　续页（第 4 页）
[在星图里打开](../#n=def.adjoint)　·　第 1 页 [nodes/def.adjoint.md](./def.adjoint.md)　·　上一页 [nodes/def.adjoint.3.md](./def.adjoint.3.md)

## 陈述（续）
设 $\mathcal C,\mathcal D$ 局部小，$F : \mathcal{C} \to \mathcal{D}$、$G : \mathcal{D} \to \mathcal{C}$ 是一对函子。$(F, G)$ 叫一对**伴随函子**，如果存在对 $X$ 反变、对 $Y$ 协变的自然同构

$$\operatorname{Hom}_{\mathcal{D}}\bigl(F(X),\ Y\bigr) \;\cong\; \operatorname{Hom}_{\mathcal{C}}\bigl(X,\ G(Y)\bigr) \qquad (X \in \mathcal{C},\ Y \in \mathcal{D})$$

这时记 $F \dashv G$：$F$ 叫 $G$ 的**左伴随**，$G$ 叫 $F$ 的**右伴随**。

> 续见 [nodes/def.adjoint.5.md](./def.adjoint.5.md)
