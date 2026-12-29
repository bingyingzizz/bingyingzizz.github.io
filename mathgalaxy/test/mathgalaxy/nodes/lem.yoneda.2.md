# 米田引理　`lem.yoneda`　·　续页（第 2 页）
[在星图里打开](../#n=lem.yoneda)　·　第 1 页 [nodes/lem.yoneda.md](./lem.yoneda.md)

## 陈述（续）
设 $\mathcal C$ 局部小，$F : \mathcal{C} \to \mathbf{Set}$ 是函子，$X \in \mathcal{C}$，并记

$$h^{X} = \operatorname{Hom}_{\mathcal{C}}(X, -) : \mathcal{C} \to \mathbf{Set}$$

则存在自然双射

$$\operatorname{Nat}(h^{X}, F) \;\cong\; F(X), \qquad \alpha \mapsto \alpha_{X}(1_{X})$$

左边是从 $h^X$ 到 $F$ 的自然变换全体。两边对 $X$ 与 $F$ 都协变，双射对两个变量都自然。对偶地，预层 $T$ 满足 $\operatorname{Nat}(h_X,T)\cong T(X)$，其中 $h_X=\operatorname{Hom}(-,X)$，此式对 $X$ 反变。

> 续见 [nodes/lem.yoneda.3.md](./lem.yoneda.3.md)
