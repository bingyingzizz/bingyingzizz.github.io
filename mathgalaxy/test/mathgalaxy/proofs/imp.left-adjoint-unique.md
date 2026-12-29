# 由伴随同构与 Yoneda 引理
`imp.left-adjoint-unique` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `lem.yoneda` 米田引理 + `prop.adjunction-opposite` 伴随的对偶 → `prop.left-adjoint-unique` 左伴随唯一

**证明。** 设 $F_{1}\dashv G$、$F_{2}\dashv G$，按 `def.adjoint` 将伴随同构记为 $\varphi_{1}, \varphi_{2}$（$\varphi_{k} : \operatorname{Hom}_{\mathcal{D}}(F_{k}X, Y) \xrightarrow{\ \sim\ } \operatorname{Hom}_{\mathcal{C}}(X, GY)$，对 $X$、$Y$ 都自然）。
- 对任意 $X \in \mathcal{C}$ 与 $Y \in \mathcal{D}$，
$$\Phi^{X}_{Y} := \varphi_{2}^{-1}\circ\varphi_{1} : \operatorname{Hom}_{\mathcal{D}}\bigl(F_{1}X, Y\bigr) \xrightarrow{\;\varphi_{1}\;} \operatorname{Hom}_{\mathcal{C}}\bigl(X, GY\bigr) \xrightarrow{\;\varphi_{2}^{-1}\;} \operatorname{Hom}_{\mathcal{D}}\bigl(F_{2}X, Y\bigr)$$
是一个对 $Y$ 自然的同构。
- 由 

> 续见 proofs/imp.left-adjoint-unique.2.md
