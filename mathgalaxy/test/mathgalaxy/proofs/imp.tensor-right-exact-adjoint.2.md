# Hom–张量伴随与余核
`imp.tensor-right-exact-adjoint` · 推出 · strong 边 · 根 `../`

`thm.balanced-hom-tensor-adjunction` 双模的张量与 Hom 伴随 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.bimodule` 双模 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `def.cokernel` 余核（范畴论） + `def.flat-module` 平坦模 + `def.exact-sequence` 一般正合列 → `prop.tensor-right-exact` 张量函子右正合

因此由 `thm.right-adjoint-preserves-limits` 的对偶结论，张量函子保持余极限。原短正合列中 $g$ 是 $f$ 的余核，即 $f$ 与零态射的余等化子。由 `prop.tensor-bifunctor`，张量函子逐变量加法，故零态射仍送到零态射。于是 $g\otimes1$ 是 $f\otimes1$ 的余核，按 `def.cokernel`，它是商去 $\operatorname{im}(f\otimes1)$ 所得的典范映射（差一个保持该映射的同构）。因此 $g\otimes1$ 满射且

$$\ker(g\otimes1)=\operatorname{im}(f\otimes1).$$

> 续见 proofs/imp.tensor-right-exact-adjoint.3.md
