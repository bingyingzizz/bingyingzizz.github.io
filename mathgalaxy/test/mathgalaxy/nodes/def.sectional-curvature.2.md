# 截面曲率　`def.sectional-curvature`　·　续页（第 2 页）
[在星图里打开](../#n=def.sectional-curvature)　·　第 1 页 [nodes/def.sectional-curvature.md](./def.sectional-curvature.md)

## 陈述（续）
**在做什么**：把曲率张量压成一个数，让「弯曲」可以比较、可以讲成故事 —— 一个二维截面上的弯曲程度。

设 $(M,g)$ 是黎曼流形，$p\in M$，$\sigma\subseteq T_{p}M$ 是二维子空间，$X,Y$ 是 $\sigma$ 的一组基。**截面曲率**定义为

$$K(\sigma) := \frac{\langle R(X,Y)Y,X\rangle}{\langle X,X\rangle\langle Y,Y\rangle-\langle X,Y\rangle^{2}} ,$$

基的选取不影响比值，证明及逐点常截面曲率的判据见 `prop.sectional-curvature-invariance`。

> 续见 [nodes/def.sectional-curvature.3.md](./def.sectional-curvature.3.md)
