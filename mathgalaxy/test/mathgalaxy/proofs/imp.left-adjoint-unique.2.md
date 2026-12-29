# 由伴随同构与 Yoneda 引理
`imp.left-adjoint-unique` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `lem.yoneda` 米田引理 + `prop.adjunction-opposite` 伴随的对偶 → `prop.left-adjoint-unique` 左伴随唯一

`lem.yoneda`，$\operatorname{Hom}(F_{1}X, -) \to \operatorname{Hom}(F_{2}X, -)$ 的自然变换都是**预合成**一个态射 $t_{X} : F_{2}X \to F_{1}X$（$t_{X} := \Phi^{X}_{F_{1}X}(1_{F_{1}X})$），即 $\Phi^{X}_{Y}(h) = h\circ t_{X}$。$\Phi^{X}$ 是自然同构，其逆也是自然变换，由 Yoneda 的唯一性 $t_{X}$ 是同构，$\theta_{X} := t_{X}^{-1} : F_{1}X \to F_{2}X$。
- $\theta$ 对 $X$ 自然：对 $x : X \to X'$，$\varphi_{k}$ 对 $X$ 自然给出 $\varphi_{k}(h\circ F_{k}(x)) = \varphi_{k}(h)\circ x$，故 $\Phi^{X}_{Y}(h\circ F_{1}(x)) = \varphi_{2}^{-1}(\varphi_{1}(h)\circ x) = \Phi^{X'}_{Y}(h)\circ F_{2}(x)$。取 $Y=F_{1}X'$、$h=1$：

> 续见 proofs/imp.left-adjoint-unique.3.md
