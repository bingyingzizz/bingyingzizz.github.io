# Bianchi 恒等式　`thm.bianchi-identity`　·　续页（第 2 页）
[在星图里打开](../#n=thm.bianchi-identity)　·　第 1 页 [nodes/thm.bianchi-identity.md](./thm.bianchi-identity.md)

## 陈述（续）
**在做什么**：曲率张量除了代数对称性，还必须满足一条**微分**恒等式 —— 它是「Einstein 张量散度为零」的几何来源，也是广义相对论里能量守恒的对应物。

设 $(M,g)$ 是光滑黎曼流形，$R$ 是曲率算子，$\nabla$ 是 Levi-Civita 联络。则

**第一Bianchi 恒等式**（代数，无挠的推论）

$$R(X,Y)Z+R(Y,Z)X+R(Z,X)Y = 0 ;$$

**第二Bianchi 恒等式**（微分）

$$(\nabla_{X}R)(Y,Z)+(\nabla_{Y}R)(Z,X)+(\nabla_{Z}R)(X,Y) = 0 ,$$

其中 $(\nabla_{X}R)(Y,Z)W := \nabla_{X}\bigl(R(Y,Z)W\bigr)-R(\nabla_{X}Y,Z)W-R(Y,\nabla_{X}Z)W-R(Y,Z)\nabla_{X}W$。

**缩并形式**。记 $R_{abcd}=\langle R(\partial_a,\partial_b)\partial_c,\partial_d\rangle$，$\operatorname{Ric}_{bc}=R_{bc}=g^{ad}R_{abcd}$，$S=g^{bc}R_{bc}$，$\nabla^i=g^{ij}\nabla_j$。则

> 续见 [nodes/thm.bianchi-identity.3.md](./thm.bianchi-identity.3.md)
