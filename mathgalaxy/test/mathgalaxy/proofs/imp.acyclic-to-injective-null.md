# 从目标复形的下界出发逐次延拓同伦
`imp.acyclic-to-injective-null` · 推出 · strong 边 · 根 `../`

`def.acyclic-complex` 零调复形 + `def.homotopy` 同伦 + `def.projective-object` 投射 / 内射对象 + `prop.image-kernel-cokernel` 像就是余核的核 → `lem.acyclic-to-injective-null` 零调源的零伦引理

设 $A^{\bullet}$ 零调，$J^{\bullet}$ 是下有界的内射对象复形，则每个上链映射 $\varphi : A \to J$ 零伦。对 $n$ 归纳构造 $s^{n} : A^{n} \to J^{n-1}$ 使 $\varphi^{n-1} = d s^{n-1} + s^{n} d$（若 $J^n=0$ 对 $n<N$ 成立，取 $s^n=0$ 对所有 $n\le N$，则等式在 $N$ 以下自动成立）。设已造到 $s^{n}$，令 $\chi = \varphi^{n} - d s^{n} : A^{n} \to J^{n}$。则
$$\chi d = d \varphi^{n-1} - d s^{n} d = d(\varphi^{n-1} - s^{n} d) = d d s^{n-1} = 0.$$
所以 $\chi$ 经 $A^{n}/\operatorname{im} d^{n-1}$ 分解。由零调性，$\operatorname{im} d^{n-1}=\ker d^n$，再由 `prop.image-kernel-cokernel` 的余像到像同构，$d$ 诱导单态射 $A^{n}/\operatorname{im} d^{n-1} \rightarrowtail A^{n+1}$

> 续见 proofs/imp.acyclic-to-injective-null.2.md
