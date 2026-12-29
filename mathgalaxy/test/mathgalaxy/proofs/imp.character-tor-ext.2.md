# 逐项配对张量与特征标
`imp.character-tor-ext` · 推出 · strong 边 · 根 `../`

`prop.qz-divisible-injective` 有理数模整数群可除且内射 + `thm.balanced-hom-tensor-adjunction` 双模的张量与 Hom 伴随 + `thm.mod-enough-projectives` 足够多投射对象 + `thm.ext-balanced` 扩展群的双边算法 + `def.tor` 挠积 → `prop.character-tor-ext` 挠积的特征对偶

由 `thm.mod-enough-projectives` 在反环上取 $A$ 的投射消解 $P$。由 `thm.balanced-hom-tensor-adjunction` 取 $S=\mathbb Z$，映射 $\lambda\mapsto[p\mapsto(m\mapsto\lambda(p\otimes m))]$ 给出 $(P_i\otimes_R M)^+\cong\operatorname{Hom}_{R^{\mathrm{op}}}(P_i,M^+)$，因为平衡关系正好保证右线性，逆向也由该公式唯一确定。此同构与微分交换，结合 `def.tor` 与 `thm.ext-balanced` 得结论。
