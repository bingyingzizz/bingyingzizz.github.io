# Ind-对象态射的复合　`prop.ind-composition`　·　续页（第 2 页）
[在星图里打开](../#n=prop.ind-composition)　·　第 1 页 [nodes/prop.ind-composition.md](./prop.ind-composition.md)

## 陈述（续）
设 $\mathcal C$ 是局部小范畴，$X=\text{“}\varinjlim_{i\in I}X_i\text{”}$、$Y=\text{“}\varinjlim_{j\in J}Y_j\text{”}$、$Z=\text{“}\varinjlim_{k\in K}Z_k\text{”}$ 是 $\mathcal C$ 的 Ind-对象。态射 $\varphi:X\to Y$ 是一族相容的类 $\varphi_i\in\varinjlim_{j}\operatorname{Hom}_{\mathcal C}(X_i,Y_j)$，$\psi:Y\to Z$ 同理。

若 $\varphi_i$ 由 $a:X_i\to Y_j$ 代表，$\psi_j$ 由 $b:Y_j\to Z_k$ 代表，令 $(\psi\varphi)_i$ 为 $ba:X_i\to Z_k$ 的类。这个类与代表的选取无关，各 $(\psi\varphi)_i$ 相容，所得的复合满足结合律，以 $1_{X_i}$ 的类组成的族为恒等态射。因此 $\operatorname{Ind}(\mathcal C)$ 是局部小范畴。

> 续见 [nodes/prop.ind-composition.3.md](./prop.ind-composition.3.md)
