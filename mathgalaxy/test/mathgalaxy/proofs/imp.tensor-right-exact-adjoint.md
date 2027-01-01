# Hom–张量伴随与余核
`imp.tensor-right-exact-adjoint` · 推出 · strong 边 · 根 `../`

`thm.balanced-hom-tensor-adjunction` 双模的张量与 Hom 伴随 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.bimodule` 双模 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `def.cokernel` 余核（范畴论） + `def.flat-module` 平坦模 + `def.exact-sequence` 一般正合列 → `prop.tensor-right-exact` 张量函子右正合

把左 $R$-模 $N$ 视为 $(R,\mathbb Z)$ 上的双模，右侧整数作用为阿贝尔群的通常整数倍，与左 $R$-作用相容。由 `thm.balanced-hom-tensor-adjunction` 取 $S=\mathbb Z$ 得伴随：

$$(-)\otimes_R N\dashv\operatorname{Hom}_{\mathbb Z}(N,-).$$

> 续见 proofs/imp.tensor-right-exact-adjoint.2.md
