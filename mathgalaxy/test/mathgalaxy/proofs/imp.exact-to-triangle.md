# 由映射锥构造比较态射
`imp.exact-to-triangle` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.distinguished-triangle` 导出三角 + `def.derived-category` 导出范畴 + `def.quasi-iso` 拟同构 + `prop.homotopy-equivalence-cone` 同伦等价的锥判据 + `prop.contractible-complex-acyclic` 可缩蕴含零调 + `thm.long-exact` 长正合列 → `prop.exact-to-triangle` 正合列给出导出三角

按 `def.mapping-cone`，记锥的项为 $K^{n+1}\oplus L^n$，令 $\varphi(k,l)=g(l)$。由 $gf=0$ 可知 $\varphi$ 是链映射。由 $f$ 是 $g$ 的核且后者逐项满，锥到第三个复形的这个链映射也逐项满，逐项映射 $(k,a)\mapsto(k,f(a))$ 由核的泛性质给出同构到 $\ker\varphi$，并把微分 $(-dk,k+da)$ 送到 $(-dk,f(k)+df(a))$，故其核复形同构于 $M(1_K)$。由 `prop.homotopy-equivalence-cone`，恒等映射的锥 $M(1_K)$ 可缩，再由 `prop.contractible-complex-acyclic`，这个核复形零调。

> 续见 proofs/imp.exact-to-triangle.2.md
