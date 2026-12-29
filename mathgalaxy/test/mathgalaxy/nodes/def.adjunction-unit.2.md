# 单位与余单位　`def.adjunction-unit`　·　续页（第 2 页）
[在星图里打开](../#n=def.adjunction-unit)　·　第 1 页 [nodes/def.adjunction-unit.md](./def.adjunction-unit.md)

## 陈述（续）
设 $F \dashv G$，记那个自然同构为

$$\Phi_{X, Y} : \operatorname{Hom}_{\mathcal{D}}\bigl(F(X), Y\bigr) \longrightarrow \operatorname{Hom}_{\mathcal{C}}\bigl(X, G(Y)\bigr)$$

把双射及其逆作用于相应的恒等态射，分别定义**单位**和**余单位**的分量。

$$\eta_{X} := \Phi_{X, F(X)}(1_{F(X)}) : X \to G F(X)$$

$$\varepsilon_{Y} := \Phi_{G(Y), Y}^{-1}(1_{G(Y)}) : F G(Y) \to Y$$

这两族分量的自然性和从它们恢复伴随双射的判据见 `prop.adjunction-triangles`。

> 续见 [nodes/def.adjunction-unit.3.md](./def.adjunction-unit.3.md)
