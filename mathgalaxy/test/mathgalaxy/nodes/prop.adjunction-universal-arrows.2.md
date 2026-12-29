# 泛箭头与伴随　`prop.adjunction-universal-arrows`　·　续页（第 2 页）
[在星图里打开](../#n=prop.adjunction-universal-arrows)　·　第 1 页 [nodes/prop.adjunction-universal-arrows.md](./prop.adjunction-universal-arrows.md)

## 陈述（续）
设 $\mathcal C,\mathcal D$ 局部小，$G:\mathcal D\to\mathcal C$ 是函子。

1. 若 $F\dashv G$ 的单位为 $\eta$，则对每个 $X\in\mathcal C$，$(F(X),\eta_X)$ 是从 $X$ 到 $G$ 的泛箭头。
2. 若已为每个 $X\in\mathcal C$ 给定从 $X$ 到 $G$ 的泛箭头 $(L_X,\eta_X)$，则存在唯一的函子 $F:\mathcal C\to\mathcal D$，使 $F(X)=L_X$ 且各 $\eta_X$ 组成自然变换 $1_{\mathcal C}\implies GF$。这时 $F\dashv G$，单位就是 $\eta$。

> 续见 [nodes/prop.adjunction-universal-arrows.3.md](./prop.adjunction-universal-arrows.3.md)
